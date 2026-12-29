<?php
if (! defined('ABSPATH')) {
    exit;
}
class bpivbFreeBlock
{
    public function __construct()
    {
        add_action('init', [$this, 'onInit']);
        add_action('enqueue_block_assets', [$this, 'pinBlockStyleVersions'], 5);
        add_action('enqueue_block_editor_assets', [$this, 'bpivbEnqueueBlockEditorAssets']);
        add_action('enqueue_block_assets', [$this, 'bpivbFrontendScript']);
        add_action('rest_api_init', function () {
            register_rest_route('bpivb/v1', '/image-proxy', [
                'methods'  => 'GET',
                'permission_callback' => function ($request) {
                    // The editor preview has no signature. Only people who manage
                    // everyone's content may fetch an address of their choosing.
                    if (current_user_can('edit_others_posts')) {
                        return true;
                    }

                    return bpivb_verify_proxy_signature(
                        $request->get_param('url'),
                        $request->get_param('sig')
                    );
                },
                //Strict URL validation before callback runs
                'args' => [
                    'sig' => [
                        'required' => false,
                        'sanitize_callback' => 'sanitize_text_field',
                    ],
                    'url' => [
                        'required' => true,
                        'sanitize_callback' => 'esc_url_raw',
                        'validate_callback' => function ($param) {

                            // Must be a valid URL
                            if (!wp_http_validate_url($param)) {
                                return false;
                            }

                            // Allow only http / https
                            $scheme = wp_parse_url($param, PHP_URL_SCHEME);
                            if (!in_array($scheme, ['http', 'https'], true)) {
                                return false;
                            }

                            return true;
                        },
                    ],
                ],

                'callback' => function ($data) {
                    $url = $data->get_param('url');

                    if (!$url) {
                        return new WP_Error('no_url', __('No URL provided', 'image-viewer'), ['status' => 400]);
                    }

                    // Stop reading at 25 MB (a large panorama fits), plus one byte so a file
                    // that was cut short can be told apart from one that just fits.
                    $max_bytes = 25 * MB_IN_BYTES;
                    $response  = wp_safe_remote_get($url, ['limit_response_size' => $max_bytes + 1]);

                    if (is_wp_error($response)) {
                        return new WP_Error('fetch_failed', __('Failed to fetch image', 'image-viewer'), ['status' => 500]);
                    }

                    if (strlen(wp_remote_retrieve_body($response)) > $max_bytes) {
                        return new WP_Error('image_too_large', __('The image is larger than 25 MB.', 'image-viewer'), ['status' => 413]);
                    }

                    if (200 !== wp_remote_retrieve_response_code($response)) {
                        return new WP_Error('fetch_failed', __('Failed to fetch image', 'image-viewer'), ['status' => 502]);
                    }

                    $body = wp_remote_retrieve_body($response);
                    // A server that sends the header twice gives a list.
                    $type = (string) current((array) wp_remote_retrieve_header($response, 'content-type'));
                    // Safe Image Mime Types Whitelist
                    $allowed_mime_types = [ 'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp' ];
                    $clean_type = '';
                    foreach ( $allowed_mime_types as $mime ) {
                        if ( strpos( strtolower( $type ), $mime ) !== false ) {
                            $clean_type = $mime;
                            break;
                        }
                    }
                    if ( empty( $clean_type ) ) {
                        return new WP_Error('invalid_mime', __('The requested file is not a valid image format.', 'image-viewer'), ['status' => 400]);
                    }
                    // Use $clean_type instead of raw $type in headers
                    add_filter('rest_pre_serve_request', function ($served, $result, $request, $server) use ($body, $clean_type) {
                        // WordPress way to send headers (no direct header())
                        $server->send_headers([
                            'Content-Type'              => $clean_type, // Safely use the whitelisted MIME type
                            'Cache-Control'             => 'max-age=3600',
                            'Content-Length'            => strlen($body),
                            'X-Content-Type-Options'    => 'nosniff',
                        ]);
                        // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- raw image bytes of a whitelisted image type, sent with nosniff; escaping would corrupt them.
                        echo $body;
                        return true;
                    }, 10, 4);
                    return new WP_REST_Response(null, 200);
                },
            ]);
        });
    }

    // Data both the editor and the page script read. `build` is where the panorama files
    // and the sample photo are loaded from, also when a plugin joins the scripts elsewhere.
    private function restData()
    {
        return 'var BPIVB_REST = ' . wp_json_encode([
            'root'  => esc_url_raw(rest_url()),
            'nonce' => wp_create_nonce('wp_rest'),
            'build' => esc_url_raw(BPIVB_DIR . 'build/'),
        ]) . ';';
    }

    // bpivb-image-viewer-directory ta block.json aer name
    public function bpivbEnqueueBlockEditorAssets()
    {
        $editor_script_data = $this->restData();

        // Prefer the in-dashboard pricing route. It lives on a submenu page registered
        // with 'manage_options' (see bpivbFreeAdminMenu), so users without that capability
        // cannot open it — they get the public product pricing page instead.
        $editor_script_data .= 'var BPIVB_PRICING = ' . wp_json_encode([
            'dashboard' => current_user_can('manage_options')
                ? admin_url('edit.php?post_type=bpivb&page=image_viewer_block#/pricing')
                : '',
            'external'  => 'https://bplugins.com/products/image-viewer/pricing/',
        ]) . ';';

        wp_add_inline_script('bpivb-image-viewer-directory-editor-script', $editor_script_data, 'before');

        // build/index.css is declared as "editorStyle" in block.json, so WordPress
        // already registers and iframes it as bpivb-image-viewer-directory-editor-style.
        // Enqueueing it again here would only load it in the outer editor document.
    }

    public function onInit()
    {
        wp_register_style('bpivb-magnify', BPIVB_ASSETS_DIR . 'css/magnify.css', [], BPIVB_PLUGIN_VERSION);
        wp_register_script('bpivb-magnify', BPIVB_ASSETS_DIR . 'js/magnify.js', ['jquery'], BPIVB_PLUGIN_VERSION, true);

        register_block_type(__DIR__ . '/build');

        // block.json lists the magnifier after our scripts, but they need it first.
        foreach (['editor-script', 'view-script'] as $handle) {
            $script = wp_scripts()->query("bpivb-image-viewer-directory-$handle");
            if ($script) {
                $script->deps[] = 'bpivb-magnify';
            }
        }
    }

    public function bpivbFrontendScript()
    {
        wp_add_inline_script('bpivb-image-viewer-directory-view-script', $this->restData(), 'before');
    }

    public function pinBlockStyleVersions()
    {
        $handles = ['bpivb-image-viewer-directory-editor-style', 'bpivb-image-viewer-directory-style'];
        $styles  = wp_styles();

        foreach ($handles as $handle) {
            if (isset($styles->registered[$handle])) {
                $styles->registered[$handle]->ver = BPIVB_PLUGIN_VERSION;
            }
        }
    }
}

new bpivbFreeBlock();

