<?php
if (! defined('ABSPATH')) {
  exit;
}

/**
 * Signs an image URL for the /bpivb/v1/image-proxy endpoint.
 *
 * The panorama viewer runs on the front end, where visitors have no capabilities,
 * so the proxy cannot be gated behind current_user_can(). Instead render.php signs
 * the URL that is already stored in the block and the endpoint verifies that
 * signature — a visitor can fetch the image the block references, and nothing else.
 *
 * @param string $url Image URL saved in the block attributes.
 * @return string HMAC signature, or '' when there is no URL to sign.
 */
function bpivb_proxy_signature( $url ) {
    if ( empty( $url ) || ! is_string( $url ) ) {
        return '';
    }

    // The REST route checks the cleaned address, so the same form is signed.
    return hash_hmac( 'sha256', 'bpivb_image_proxy|' . esc_url_raw( $url ), wp_salt( 'auth' ) );
}

/**
 * A signature lets visitors make the server fetch the address, so only published
 * content written by someone who manages everyone's content gets one. Drafts,
 * previews and REST renders can be made by people who may not publish.
 *
 * @param string $url Image URL saved in the block.
 * @return bool
 */
function bpivb_can_sign_image( $url ) {
    if ( wp_is_serving_rest_request() || is_preview() ) {
        return false;
    }

    // The shortcode passes the viewer post, which is where its image comes from.
    $post = apply_filters( 'bpivb_image_source_post', get_post() );

    // No post: templates and widgets, which only administrators edit.
    if ( ! $post ) {
        return true;
    }

    if ( ! in_array( $post->post_status, array( 'publish', 'private' ), true ) ) {
        return false;
    }

    /**
     * Image hosts that are proxied whoever wrote the post.
     *
     * @param string[] $hosts Host names, such as "images.example.com".
     */
    $hosts = (array) apply_filters( 'bpivb_proxy_allowed_hosts', array() );

    return user_can( (int) $post->post_author, 'edit_others_posts' )
        || in_array( wp_parse_url( $url, PHP_URL_HOST ), $hosts, true );
}

/**
 * Verifies a signature produced by bpivb_proxy_signature().
 *
 * @param string $url       URL exactly as it was signed.
 * @param string $signature Signature supplied by the request.
 * @return bool
 */
function bpivb_verify_proxy_signature( $url, $signature ) {
    if ( empty( $signature ) || ! is_string( $signature ) ) {
        return false;
    }

    $expected = bpivb_proxy_signature( $url );

    return '' !== $expected && hash_equals( $expected, $signature );
}
