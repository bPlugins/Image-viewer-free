<?php
/**
 * Plugin Name: All In One Image Viewer
 * Plugin URI: https://bplugins.com/
 * Description: Turn an image into an interactive viewer: zoom, magnify, image map and 360° panorama rotation.
 * Version: 1.1.5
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

// The Pro plugin's file while Pro is on, or '' when it is not.
$bpivb_pro = ( static function ( $self ) {
	// Pro has already loaded, whatever its folder is called.
	if ( defined( 'BPIVB_HAS_PRO' ) && defined( 'BPIVB_PLUGIN_PATH' ) ) {
		return plugin_basename( BPIVB_PLUGIN_PATH . 'image-viewer.php' );
	}

	$active = (array) get_option( 'active_plugins', array() );
	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) );
	}
	foreach ( array( 'image-viewer-pro/image-viewer.php', 'image-viewer/image-viewer.php' ) as $file ) {
		// Only Pro ships the full Freemius SDK, so a second copy of this plugin is not taken for it.
		if ( $file !== $self && in_array( $file, $active, true ) && is_file( WP_PLUGIN_DIR . '/' . dirname( $file ) . '/vendor/freemius/start.php' ) ) {
			return $file;
		}
	}
	return '';
} )( plugin_basename( __FILE__ ) );

// Switches this plugin off, because Pro already has all of its features.
$bpivb_step_aside = static function ( $pro ) {
	// Network active here but Pro only on this site: stay idle, or every other site would lose its viewers.
	$network = is_multisite() ? (array) get_site_option( 'active_sitewide_plugins', array() ) : array();
	if ( isset( $network[ plugin_basename( __FILE__ ) ] ) && ! isset( $network[ $pro ] ) ) {
		return;
	}

	// Switched on a moment ago: remember it, so the page after WordPress's redirect can say so.
	add_action( 'activated_plugin', static function ( $plugin ) {
		if ( plugin_basename( __FILE__ ) === $plugin ) {
			set_transient( 'bpivb_just_activated', 1, MINUTE_IN_SECONDS );
		}
	} );

	$just_activated = false;
	add_action( 'admin_init', static function () use ( &$just_activated ) {
		// A background request shows no message, so the next page does it.
		if ( wp_doing_ajax() ) {
			return;
		}
		// Only then would WordPress say "Plugin activated." for a plugin that switches itself off.
		if ( get_transient( 'bpivb_just_activated' ) ) {
			delete_transient( 'bpivb_just_activated' );
			$just_activated = true;
			unset( $_GET['activate'] );
		}
		$network_wide = is_plugin_active_for_network( plugin_basename( __FILE__ ) );
		deactivate_plugins( plugin_basename( __FILE__ ), true );
		// The deactivation hook does not run here.
		if ( ! defined( 'BPIVB_IMAGE_CACHE_LIFETIME' ) ) { // Another copy may have loaded its own file.
			require_once __DIR__ . '/includes/image-cache.php';
		}
		bpivb_image_cache_on_deactivation( $network_wide );
	} );

	// Says why the plugin is not active. Shown once, on the request that switches it off.
	$notice = static function () use ( &$just_activated ) {
		if ( ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		$message = $just_activated
			? __( 'All In One Image Viewer was not activated because its Pro version is active and already includes all of its features.', 'image-viewer' )
			: __( 'All In One Image Viewer was turned off because its Pro version is active and already includes all of its features.', 'image-viewer' );
		echo '<div class="notice notice-warning is-dismissible"><p>' . esc_html( $message ) . '</p></div>';
	};
	add_action( 'admin_notices', $notice );
	add_action( 'network_admin_notices', $notice );
};

if ( $bpivb_pro ) {
	$bpivb_step_aside( $bpivb_pro );
	return;
}

// Another copy of this plugin has already loaded.
if ( defined( 'BPIVB_PLUGIN_PATH' ) || function_exists( 'iv_fs' ) ) {
	return;
}

// Pro looks for this function when it is switched on beside this plugin, or loads after it.
// It then leaves the request to this plugin, which switches itself off for the next one.
add_action( 'bpivb_pro_loaded', $bpivb_step_aside );
if ( ! function_exists( 'iv_fs' ) ) {
	// The released Pro versions check for this exact name.
	function iv_fs() { // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedFunctionFound
		return new class() {
			public function set_basename( $is_premium = false, $file = '' ) {
				if ( $is_premium ) {
					do_action( 'bpivb_pro_loaded', plugin_basename( $file ) );
				}
			}

			// Any other call must not stop the site while Pro is being switched on.
			public function __call( $name, $arguments ) {
				return false;
			}
		};
	}
}

// Constant
define( 'BPIVB_PLUGIN_VERSION', '1.1.5' );
define( 'BPIVB_PLUGIN_PATH', plugin_dir_path( __FILE__ ) );
define( 'BPIVB_DIR', plugin_dir_url( __FILE__ ) );
define( 'BPIVB_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );

// Clears this plugin's old entry from the fs_active_plugins option.
require_once __DIR__ . '/includes/forget-old-freemius-sdk.php';

// Main file logic
require_once __DIR__ . '/includes/class-bpivbPlugin.php';
require_once __DIR__ . '/includes/plugin-links.php';
require_once __DIR__ . '/includes/block-category.php';

// Ready-made sections for the inserter.
require_once __DIR__ . '/includes/patterns.php';

// Opens the Help & Demo page on first activation.
require_once __DIR__ . '/includes/activation-redirect.php';
register_activation_hook( __FILE__, 'bpivb_on_activation' );

// Deletes the kept panorama images, see includes/image-cache.php.
register_deactivation_hook( __FILE__, 'bpivb_image_cache_on_deactivation' );

new bpivbFreePlugin();
