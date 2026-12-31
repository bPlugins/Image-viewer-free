<?php
  if (! defined('ABSPATH')) {
    exit;
  }
/**
 * @var array $attributes
 */
  $bpivb_id = wp_unique_id( 'bpivbImageViewer-' );

  // The stored block content stays as it is, only what is shown changes.
  $bpivb_attributes = $attributes;
  $bpivb_attributes['img'] = array_map( 'bpivb_plain_text', (array) ( $attributes['img'] ?? array() ) );

  // The panorama viewer proxies its image through /bpivb/v1/image-proxy, which
  // visitors cannot call using a capability check. Sign the URL this block already
  // stores so the front end can fetch that one image and nothing else.
  $bpivb_url = $bpivb_attributes['img']['url'] ?? '';
  unset( $bpivb_attributes['panoSig'] );
  if ( 'pano' === $attributes['viewerType'] && $bpivb_url && is_string( $bpivb_url ) && bpivb_can_sign_image( $bpivb_url ) ) {
    $bpivb_attributes['panoSig'] = bpivb_proxy_signature( $bpivb_url );
  }

  // Hotspot links become real <a href> on the page, so only safe link types pass.
  if ( ! empty( $bpivb_attributes['maps'] ) && is_array( $bpivb_attributes['maps'] ) ) {
    // An area nobody has moved, linked, named or shown is only the editor's starting box.
    // Older versions gave that box the link and title checked here.
    $bpivb_attributes['maps'] = array_values( array_filter( $bpivb_attributes['maps'], static function ( $map ) {
      if ( ! is_array( $map ) || ! empty( $map['mapShow'] ) || ! in_array( $map['link'] ?? '', array( '', 'https://bplugins.com/' ), true ) || ! in_array( $map['title'] ?? '', array( '', 'bPlugins' ), true ) ) {
        return true;
      }
      $box = array();
      foreach ( array( 'top', 'left', 'width', 'height' ) as $key ) {
        $box[ $key ] = (float) ( $map[ $key ] ?? 0 );
      }
      // The box of block.json, or one of the boxes "Add New Map" starts with, see addPosition() in Edit.js.
      $is_start = array( 100.0 ) === array_values( array_unique( $box ) )
        || ( 30.0 === $box['width'] && 30.0 === $box['height'] && $box['top'] === $box['left'] && 0.0 === fmod( $box['top'], 5 ) );
      return ! $is_start;
    } ) );

    foreach ( $bpivb_attributes['maps'] as $bpivb_i => $bpivb_map ) {
      if ( is_array( $bpivb_map ) ) {
        $bpivb_attributes['maps'][ $bpivb_i ]['link']  = bpivb_map_link( $bpivb_map['link'] ?? '' );
        $bpivb_attributes['maps'][ $bpivb_i ]['title'] = bpivb_plain_text( $bpivb_map['title'] ?? '' );
      }
    }
  }

  // Square brackets inside a text would be read as a shortcode. The encoded text has no quotes of its own.
  $bpivb_json = preg_replace_callback( '/"[^"]*"/', static function ( $text ) {
    return str_replace( array( '[', ']' ), array( '\u005B', '\u005D' ), $text[0] );
  }, wp_json_encode( $bpivb_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) );

?>
  <div 
  <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
  <?php echo get_block_wrapper_attributes(); ?> 
  id='<?php echo esc_attr( $bpivb_id ); ?>' 
  data-attributes='<?php echo esc_attr( $bpivb_json ); ?>'>
</div>
