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
 * The post whose content is being drawn. A page can show content of several people, because
 * a synced pattern, a shortcode or a list of posts brings its own.
 */
class bpivbImageSource {

	/** @var array Posts being drawn, the innermost last. */
	private static $posts = array();

	public static function enter( $post ) {
		self::$posts[] = $post;
	}

	public static function leave() {
		array_pop( self::$posts );
	}

	/** @return bool Whether saved content is being drawn, and not a file of the theme. */
	public static function in_content() {
		return (bool) self::$posts;
	}

	/** @return WP_Post|null */
	public static function current() {
		return self::$posts ? end( self::$posts ) : get_post();
	}
}

/**
 * Draws something as content of the given post.
 *
 * @param WP_Post|null $post   Where the content is saved.
 * @param callable     $render Returns the HTML.
 * @return string
 */
function bpivb_with_image_source( $post, $render ) {
	bpivbImageSource::enter( $post );
	try {
		return $render();
	} finally {
		bpivbImageSource::leave();
	}
}

// A synced pattern belongs to its own author, not to the author of the page.
add_filter( 'register_block_type_args', static function ( $args, $name ) {
	if ( 'core/block' !== $name || empty( $args['render_callback'] ) ) {
		return $args;
	}
	$render                  = $args['render_callback'];
	$args['render_callback'] = static function ( $attributes, ...$rest ) use ( $render ) {
		return bpivb_with_image_source( get_post( absint( $attributes['ref'] ?? 0 ) ), static function () use ( $render, $attributes, $rest ) {
			return $render( $attributes, ...$rest );
		} );
	};
	return $args;
}, 10, 2 );

// A Query Loop inside a post changes the current post, but its viewers are still saved in the outer one.
add_filter( 'the_content', static function ( $content ) {
	bpivbImageSource::enter( get_post() );
	return $content;
}, PHP_INT_MIN );
add_filter( 'the_content', static function ( $content ) {
	bpivbImageSource::leave();
	return $content;
}, PHP_INT_MAX );

/**
 * Remembers the widgets and template parts of this page. Only administrators can edit them.
 *
 * @param string $markup Block markup to add.
 * @return string[]
 */
function bpivb_admin_markup( $markup = '' ) {
	static $list = array();
	if ( $markup ) {
		$list[] = $markup;
	}
	return $list;
}

add_filter( 'widget_block_content', static function ( $content ) {
	bpivb_admin_markup( $content );
	return $content;
}, 1 );
foreach ( array( 'post', 'file' ) as $bpivb_part ) {
	add_action( "render_block_core_template_part_$bpivb_part", static function ( $id, $attributes, $source, $content ) {
		bpivb_admin_markup( $content );
	}, 10, 4 );
}
unset( $bpivb_part );

/**
 * @param array  $blocks Parsed blocks.
 * @param string $url    Image URL.
 * @return bool Whether one of the viewers shows this image.
 */
function bpivb_blocks_have_image( $blocks, $url ) {
	foreach ( $blocks as $block ) {
		$found = 'bpivb/image-viewer-directory' === $block['blockName'] && bpivb_plain_text( $block['attrs']['img']['url'] ?? '' ) === $url;
		if ( $found || bpivb_blocks_have_image( $block['innerBlocks'], $url ) ) {
			return true;
		}
	}
	return false;
}

/**
 * A signature lets visitors make the server fetch the address, so only addresses in
 * published content by someone who manages everyone's content, or in the site's own
 * templates and widgets, get one. Drafts, previews and REST renders can be made by
 * people who may not publish.
 *
 * @param string $url Image URL saved in the block.
 * @return bool
 */
function bpivb_can_sign_image( $url ) {
	global $_wp_current_template_content;

	if ( wp_is_serving_rest_request() || is_preview() ) {
		return false;
	}

	// The address counts, not the place: an author's block in the same page gets nothing from this.
	foreach ( array_merge( bpivb_admin_markup(), array( (string) $_wp_current_template_content ) ) as $markup ) {
		if ( bpivb_blocks_have_image( parse_blocks( $markup ), $url ) ) {
			return true;
		}
	}

	$post = bpivbImageSource::current();

	// No post: the files of the theme, or content whose author is not known.
	if ( ! $post ) {
		return ! bpivbImageSource::in_content();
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

/**
 * WordPress stores "&" as "&amp;" for people who may not save raw HTML. The page script
 * uses these values as text, so they are turned back.
 *
 * @param mixed $text Saved value.
 * @return mixed
 */
function bpivb_plain_text( $text ) {
	return is_string( $text ) ? wp_specialchars_decode( $text, ENT_NOQUOTES ) : $text;
}

/**
 * Link of a map area, or '' when its type is not allowed.
 *
 * @param mixed $link Saved link.
 * @return string
 */
function bpivb_map_link( $link ) {
	// Anything but text is dropped, or the browser would turn it into a URL.
	if ( ! is_string( $link ) ) {
		return '';
	}
	$link = trim( bpivb_plain_text( $link ) );
	$safe = esc_url_raw( $link, array( 'http', 'https', 'mailto', 'tel', 'sms' ) );

	// In "example.com:8080/x" the name before the port is not a scheme.
	if ( '' === $safe && preg_match( '#^(localhost|[a-z0-9-]+(\.[a-z0-9-]+)+):\d{1,5}([/?\#]|$)#iD', $link ) ) {
		return esc_url_raw( 'http://' . $link );
	}

	// WordPress puts http:// before an address without a scheme. Take it off again,
	// unless the first part looks like a domain and not like a page or a file.
	if ( 0 === strpos( $safe, 'http://' ) && 0 !== stripos( $link, 'http:' ) ) {
		$first = strtok( $link, '/?#' );
		if ( false === strpos( $first, '.' ) || in_array( $first, array( '.', '..' ), true ) || preg_match( '/\.(html?|php|pdf|jpe?g|png|gif|webp|avif|svg|docx?|xlsx?|pptx?|csv|txt|zip|mp3|mp4)$/i', $first ) ) {
			$safe = substr( $safe, 7 );
		}
	}
	return $safe;
}
