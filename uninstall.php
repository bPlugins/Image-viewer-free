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
if ( ! function_exists( 'get_plugins' ) ) {
    require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
foreach ( get_plugins() as $bpivb_file => $bpivb_data ) {
    if ( WP_UNINSTALL_PLUGIN !== $bpivb_file && ( 'image-viewer-pro/image-viewer.php' === $bpivb_file || in_array( $bpivb_data['TextDomain'] ?? '', array( 'image-viewer', 'image-viewer-pro' ), true ) ) ) {
        return;
    }
}

// Loaded only now: an active second copy has these functions already.
require_once __DIR__ . '/includes/image-cache.php';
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
