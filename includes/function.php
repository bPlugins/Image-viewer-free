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
 * Drafts, previews and REST renders can be made by people who may not publish,
 * so only published content gets a signature.
 *
 * @return bool
 */
function bpivb_can_sign_image() {
    if ( wp_is_serving_rest_request() || is_preview() ) {
        return false;
    }

    $post = get_post();

    return ! $post || in_array( $post->post_status, array( 'publish', 'private' ), true );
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
