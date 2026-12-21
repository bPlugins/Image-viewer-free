<?php
/**
 * Older versions listed this plugin's bundled SDK in the fs_active_plugins option.
 * The SDK is gone now, so another Freemius plugin that still picks that path as the
 * newest SDK would stop with a fatal error. Remove the old entry once, in the admin.
 *
 * @package BPIVB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( is_admin() && ! get_option( 'bpivb_sdk_entry_cleared' ) ) {
	global $fs_active_plugins;
	$bpivb_sdk_path = plugin_basename( BPIVB_PLUGIN_PATH . 'vendor/freemius-lite' );
	$bpivb_fs       = is_object( $fs_active_plugins ) ? $fs_active_plugins : get_option( 'fs_active_plugins' );
	if ( is_object( $bpivb_fs ) && isset( $bpivb_fs->plugins[ $bpivb_sdk_path ] ) ) {
		unset( $bpivb_fs->plugins[ $bpivb_sdk_path ] );
		if ( isset( $bpivb_fs->newest->sdk_path ) && $bpivb_sdk_path === $bpivb_fs->newest->sdk_path ) {
			unset( $bpivb_fs->newest );
		}
		update_option( 'fs_active_plugins', $bpivb_fs );
	}
	update_option( 'bpivb_sdk_entry_cleared', 1, false );
	unset( $bpivb_sdk_path, $bpivb_fs );
}

// Freemius lite (1.1.3 and older) also left its own options. Remove this plugin's
// part only; the shared options go when no other plugin has data in them.
if ( is_admin() && ! get_option( 'bpivb_old_leftovers_cleaned' ) ) {
	delete_option( 'image-viewer-redirect' );
	$bpivb_accounts = get_option( 'fs_lite_accounts' );
	if ( is_array( $bpivb_accounts ) ) {
		$bpivb_changed = false;
		foreach ( $bpivb_accounts as $bpivb_key => $bpivb_list ) {
			if ( is_array( $bpivb_list ) && array_key_exists( 'image-viewer', $bpivb_list ) ) {
				unset( $bpivb_accounts[ $bpivb_key ]['image-viewer'] );
				$bpivb_changed = true;
			}
		}
		if ( $bpivb_changed ) {
			if ( array_filter( $bpivb_accounts ) ) {
				update_option( 'fs_lite_accounts', $bpivb_accounts );
			} else {
				delete_option( 'fs_lite_accounts' );
				delete_option( 'fs_lite_unique_id' );
			}
		}
	}
	unset( $bpivb_accounts, $bpivb_changed, $bpivb_key, $bpivb_list );
	update_option( 'bpivb_old_leftovers_cleaned', 1, false );
}
