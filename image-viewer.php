<?php
/**
 * Plugin Name: All In One Image Viewer
 * Plugin URI: https://bplugins.com/
 * Description: Turn an image into an interactive viewer: zoom, magnify, image map and 360° panorama rotation.
 * Version: 1.1.4
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com/
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: image-viewer
 */

// ABS PATH
if (!defined('ABSPATH')) { exit; }


// Do nothing while the Pro plugin is active, and switch this one off.
$bpivb_pro_active = ( static function ( $self ) {
	$pro    = array_diff( array( 'image-viewer-pro/image-viewer.php', 'image-viewer/image-viewer.php' ), array( $self ) );
	$active = (array) get_option( 'active_plugins', array() );
	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) );
	}
	return (bool) array_intersect( $pro, $active );
} )( plugin_basename( __FILE__ ) );

if ( $bpivb_pro_active ) {
	// Switched on a moment ago: remember it, so the page after WordPress's redirect can say so.
	add_action( 'activated_plugin', static function ( $plugin ) {
		if ( plugin_basename( __FILE__ ) === $plugin ) {
			set_transient( 'bpivb_just_activated', 1, MINUTE_IN_SECONDS );
		}
	} );

	$bpivb_just_activated = false;
	add_action( 'admin_init', static function () use ( &$bpivb_just_activated ) {
		// Only then would WordPress say "Plugin activated." for a plugin that switches itself off.
		if ( get_transient( 'bpivb_just_activated' ) ) {
			delete_transient( 'bpivb_just_activated' );
			$bpivb_just_activated = true;
			unset( $_GET['activate'] );
		}
		deactivate_plugins( plugin_basename( __FILE__ ), true );
	} );

	// Says why the plugin is not active. Shown once, on the request that switches it off.
	add_action( 'admin_notices', static function () use ( &$bpivb_just_activated ) {
		if ( ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		$message = $bpivb_just_activated
			? __( 'All In One Image Viewer was not activated because its Pro version is active and already includes all of its features.', 'image-viewer' )
			: __( 'All In One Image Viewer was turned off because its Pro version is active and already includes all of its features.', 'image-viewer' );
		echo '<div class="notice notice-warning is-dismissible"><p>' . esc_html( $message ) . '</p></div>';
	} );
	return;
}

    // Constant
    $bpivb_http_host = isset( $_SERVER['HTTP_HOST'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) ) : '';
    // Local hosts carry a port (Studio serves on localhost:PORT), so an exact
    // 'localhost' comparison never matched and asset versions stayed frozen.
    $bpivb_is_local = (bool) preg_match( '/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/', $bpivb_http_host );
    define( 'BPIVB_PLUGIN_VERSION', $bpivb_is_local ? time() : '1.1.4' );
    define('BPIVB_PLUGIN_PATH', plugin_dir_path(__FILE__));
    define('BPIVB_DIR', plugin_dir_url(__FILE__));
    define('BPIVB_ASSETS_DIR', plugin_dir_url(__FILE__) . 'assets/');

    // Clears this plugin's old entry from the fs_active_plugins option.
    require_once BPIVB_PLUGIN_PATH . 'includes/forget-old-freemius-sdk.php';

    // Main file logic
    require_once BPIVB_PLUGIN_PATH . 'includes/class-bpivbPlugin.php';
    require_once __DIR__ . '/includes/plugin-links.php';
    require_once __DIR__ . '/includes/block-category.php';

    // Ready-made sections for the inserter.
    require_once BPIVB_PLUGIN_PATH . 'includes/patterns.php';

    // Black Friday sale: its facts, its submenu page, and its page container.
    require_once BPIVB_PLUGIN_PATH . 'includes/admin/Deal.php';

    // Promotional notices (BFCM / Black Friday).
    require_once BPIVB_PLUGIN_PATH . 'includes/bfcm-notice.php';

    new bpivbPlugin();

    // Redirect to the Help & Demo page on first activation.
    register_activation_hook( __FILE__, 'bpivb_on_activation' );
    add_action( 'admin_init', 'bpivb_maybe_redirect_after_activation' );

    /**
     * Set a flag so we know a redirect is needed on the next admin page load.
     */
    function bpivb_on_activation() {
        update_option( 'bpivb_activation_redirect', true );
    }

    /**
     * Redirect to the Help & Demo dashboard page once after activation.
     */
    function bpivb_maybe_redirect_after_activation() {
        if ( ! get_option( 'bpivb_activation_redirect', false ) ) {
            return;
        }

        delete_option( 'bpivb_activation_redirect' );

        // Don't redirect on bulk activate or WP-CLI.
        // phpcs:ignore WordPress.Security.NonceVerification.Recommended
        $activate_multi = isset( $_GET['activate-multi'] ) ? sanitize_text_field( wp_unslash( $_GET['activate-multi'] ) ) : '';
        if ( wp_doing_ajax() || ( defined( 'WP_CLI' ) && WP_CLI ) || ! empty( $activate_multi ) ) {
            return;
        }

        wp_safe_redirect( admin_url( 'edit.php?post_type=bpivb&page=image_viewer_block' ) );
        exit;
    }

