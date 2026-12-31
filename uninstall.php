<?php
/**
 * Uninstall handler for All In One Image Viewer.
 *
 * Cleans up plugin data when the plugin is deleted from the admin.
 * Only runs if the user has opted in via the "Delete data on uninstall" setting.
 * On a network it cleans the site WordPress runs it on, the other sites keep their data.
 *
 * @package image-viewer
 */

// Exit if not called by WordPress.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

$bpivbDeleteData = (bool) get_option( 'bpivb_delete_data_on_uninstall', false );

if ( ! $bpivbDeleteData ) {
    return;
}

// Pro uses the same posts and options, and so does a second copy of this plugin.
// Keep everything while one of them is installed, whatever its folder is called.
// Plugins of others can have the text domain "image-viewer" too, so the author counts as well.
if ( ! function_exists( 'get_plugins' ) ) {
    require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
// WP_UNINSTALL_PLUGIN names only the first plugin of a bulk delete, so this copy is known by its folder.
// A copy deleted a moment ago can still be in the list, so its file is checked too.
foreach ( get_plugins() as $bpivb_file => $bpivb_data ) {
    if ( basename( __DIR__ ) === dirname( $bpivb_file ) || ! file_exists( WP_PLUGIN_DIR . '/' . $bpivb_file ) ) {
        continue;
    }
    $bpivb_same_domain = in_array( $bpivb_data['TextDomain'] ?? '', array( 'image-viewer', 'image-viewer-pro' ), true );
    if ( 'image-viewer-pro/image-viewer.php' === $bpivb_file || ( $bpivb_same_domain && false !== stripos( $bpivb_data['Author'] ?? '', 'bplugins' ) ) ) {
        return;
    }
}

// Another copy that ran in this request has loaded its own file.
if ( ! defined( 'BPIVB_IMAGE_CACHE_LIFETIME' ) ) {
    require_once __DIR__ . '/includes/image-cache.php';
}
bpivb_image_cache_delete();

// 1. Delete all 'bpivb' custom post type posts and their meta/revisions.
$bpivb_post_ids = get_posts( array(
    'post_type'   => 'bpivb',
    // 'any' alone leaves out trashed and auto-draft viewers.
    'post_status' => array_values( get_post_stati() ),
    'numberposts' => -1,
    'fields'      => 'ids',
) );

if ( ! empty( $bpivb_post_ids ) ) {
    foreach ( $bpivb_post_ids as $post_id ) {
        wp_delete_post( $post_id, true ); // Force delete (bypass trash).
    }
}

// 2. Delete plugin options.
delete_option( 'bpivb_delete_data_on_uninstall' );
delete_option( 'bpivb_activation_redirect' );
delete_option( 'bpivb_redirected_once' );
delete_option( 'bpivb_sdk_entry_cleared' );
delete_option( 'bpivb_old_leftovers_cleaned' );
delete_option( 'bpivb_proxy_cache_cleared' );

// 3. Delete what the offer notice of 1.1.4 remembered for each user.
delete_metadata( 'user', 0, 'bpl_bfcm2026_image_viewer_dismissed', '', true );
