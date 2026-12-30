<?php
/**
 * Keeps the panorama images the image proxy downloaded, so repeated requests for one
 * address do not download it again.
 *
 * The files are in the uploads folder under names that cannot be guessed, and only the
 * proxy sends them. They are deleted after some hours, when the folder gets too big,
 * and when the plugin is switched off or deleted.
 *
 * @package image-viewer
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const BPIVB_IMAGE_CACHE_LIFETIME = 12 * HOUR_IN_SECONDS;
const BPIVB_IMAGE_CACHE_MAX_SIZE = 100 * MB_IN_BYTES;
// An empty file stands for a download that failed.
const BPIVB_IMAGE_CACHE_FAILED_LIFETIME = 5 * MINUTE_IN_SECONDS;

add_action( 'bpivb_clean_image_cache', 'bpivb_image_cache_clean' );

/**
 * @return string Folder of the kept images.
 */
function bpivb_image_cache_dir() {
	return wp_upload_dir( null, false )['basedir'] . '/bpivb-image-cache';
}

/**
 * @param string $url Image address.
 * @return string Path of its kept file.
 */
function bpivb_image_cache_path( $url ) {
	return bpivb_image_cache_dir() . '/' . hash_hmac( 'sha256', 'bpivb_image_cache|' . esc_url_raw( $url ), wp_salt( 'auth' ) );
}

/**
 * @return WP_Filesystem_Direct|null Null where PHP may not write files itself. Nothing is kept there.
 */
function bpivb_image_cache_filesystem() {
	global $wp_filesystem;

	require_once ABSPATH . 'wp-admin/includes/file.php';

	return 'direct' === get_filesystem_method() && WP_Filesystem() ? $wp_filesystem : null;
}

/**
 * @param string $path Kept file.
 * @return bool
 */
function bpivb_image_cache_is_fresh( $path ) {
	clearstatcache( true, $path );
	if ( ! is_file( $path ) ) {
		return false;
	}
	$lifetime = filesize( $path ) ? BPIVB_IMAGE_CACHE_LIFETIME : BPIVB_IMAGE_CACHE_FAILED_LIFETIME;

	return filemtime( $path ) > time() - $lifetime;
}

/**
 * @param string $url Image address.
 * @return string|false Image bytes, '' when the download failed a moment ago, false when nothing is kept.
 */
function bpivb_image_cache_get( $url ) {
	$path       = bpivb_image_cache_path( $url );
	$filesystem = bpivb_image_cache_is_fresh( $path ) ? bpivb_image_cache_filesystem() : null;

	return $filesystem ? $filesystem->get_contents( $path ) : false;
}

/**
 * @param string $url  Image address.
 * @param string $body Image bytes, or '' when the download failed.
 */
function bpivb_image_cache_set( $url, $body ) {
	$dir        = bpivb_image_cache_dir();
	$filesystem = bpivb_image_cache_filesystem();
	if ( ! $filesystem || ! wp_mkdir_p( $dir ) ) {
		return;
	}

	// Nobody can list the folder, and Apache does not send its files at all.
	if ( ! is_file( "$dir/index.html" ) ) {
		$filesystem->put_contents( "$dir/index.html", '' );
		$filesystem->put_contents( "$dir/.htaccess", "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n" );
	}

	bpivb_image_cache_clean( strlen( $body ) );

	// Moved into place, so nobody reads a half written file.
	$path = bpivb_image_cache_path( $url );
	$temp = $path . '-' . wp_generate_password( 8, false );
	if ( $filesystem->put_contents( $temp, $body ) ) {
		$filesystem->move( $temp, $path, true );
	}
	bpivb_image_cache_schedule( time() );
}

/**
 * Deletes what is too old, then the oldest files until the rest and the new file fit.
 *
 * @param int $new_size Size of the file about to be added.
 */
function bpivb_image_cache_clean( $new_size = 0 ) {
	$dir   = bpivb_image_cache_dir();
	$names = is_dir( $dir ) ? array_diff( scandir( $dir ), array( '.', '..', 'index.html', '.htaccess' ) ) : array();
	$ages  = array();
	$total = (int) $new_size;

	foreach ( $names as $name ) {
		$path = "$dir/$name";
		if ( bpivb_image_cache_is_fresh( $path ) ) {
			$ages[ $path ] = filemtime( $path );
			$total        += filesize( $path );
		} else {
			wp_delete_file( $path );
		}
	}

	asort( $ages );
	foreach ( array_keys( $ages ) as $path ) {
		if ( $total <= BPIVB_IMAGE_CACHE_MAX_SIZE ) {
			break;
		}
		$total -= filesize( $path );
		wp_delete_file( $path );
		unset( $ages[ $path ] );
	}

	if ( $ages ) {
		bpivb_image_cache_schedule( min( $ages ) );
	}
}

/**
 * Plans the next clean-up. Without files nothing stays planned.
 *
 * @param int $oldest When the oldest file was made.
 */
function bpivb_image_cache_schedule( $oldest ) {
	if ( ! wp_next_scheduled( 'bpivb_clean_image_cache' ) ) {
		wp_schedule_single_event( $oldest + BPIVB_IMAGE_CACHE_LIFETIME, 'bpivb_clean_image_cache' );
	}
}

/**
 * Deletes the folder of the current site.
 */
function bpivb_image_cache_delete() {
	wp_unschedule_hook( 'bpivb_clean_image_cache' );

	$filesystem = is_dir( bpivb_image_cache_dir() ) ? bpivb_image_cache_filesystem() : null;
	if ( $filesystem ) {
		$filesystem->delete( bpivb_image_cache_dir(), true );
	}
}

/**
 * Runs when the plugin is switched off. Every site of a network has its own folder.
 *
 * @param bool $network_wide Switched off for the whole network.
 */
function bpivb_image_cache_on_deactivation( $network_wide ) {
	if ( ! is_multisite() || ! $network_wide ) {
		bpivb_image_cache_delete();
		return;
	}
	foreach ( get_sites( array( 'fields' => 'ids', 'number' => 0 ) ) as $site_id ) {
		switch_to_blog( $site_id );
		bpivb_image_cache_delete();
		restore_current_blog();
	}
}
