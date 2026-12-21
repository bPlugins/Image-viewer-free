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
