<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'admin_init', 'bpivb_maybe_redirect_after_activation' );

/**
 * Set a flag so we know a redirect is needed on the next admin page load.
 */
function bpivb_on_activation( $network_wide = false ) {
    // Only the first single-site activation redirects.
    if ( $network_wide || ( defined( 'WP_CLI' ) && WP_CLI ) || get_option( 'bpivb_redirected_once' ) ) {
        return;
    }
    update_option( 'bpivb_activation_redirect', true );
}

/**
 * Redirect to the Help & Demo dashboard page once after activation.
 */
function bpivb_maybe_redirect_after_activation() {
    if ( ! get_option( 'bpivb_activation_redirect', false ) ) {
        return;
    }

    // Wait for a real admin page load, so a background request cannot use up the redirect.
    if ( wp_doing_ajax() || ! current_user_can( 'manage_options' ) || is_network_admin() ) {
        return;
    }

    delete_option( 'bpivb_activation_redirect' );
    update_option( 'bpivb_redirected_once', true );

    // Don't redirect on bulk activate or WP-CLI.
    // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only reads which screen WordPress sent us to.
    $activate_multi = isset( $_GET['activate-multi'] ) ? sanitize_text_field( wp_unslash( $_GET['activate-multi'] ) ) : '';
    if ( ( defined( 'WP_CLI' ) && WP_CLI ) || ! empty( $activate_multi ) ) {
        return;
    }

    wp_safe_redirect( admin_url( 'edit.php?post_type=bpivb&page=image_viewer_block' ) );
    exit;
}
