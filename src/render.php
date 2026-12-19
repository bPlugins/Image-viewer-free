<?php
  if (! defined('ABSPATH')) {
    exit;
  }
/**
 * @var array $attributes
 */
  $bpivb_id = wp_unique_id( 'bpivbImageViewer-' );

  // The panorama viewer proxies its image through /bpivb/v1/image-proxy, which
  // visitors cannot call using a capability check. Sign the URL this block already
  // stores so the front end can fetch that one image and nothing else.
  $bpivb_attributes = $attributes;
  if ( ! empty( $bpivb_attributes['img']['url'] ) ) {
    $bpivb_attributes['panoSig'] = bpivb_proxy_signature( $bpivb_attributes['img']['url'] );
  }

?>
  <div 
  <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
  <?php echo get_block_wrapper_attributes(); ?> 
  id='<?php echo esc_attr( $bpivb_id ); ?>' 
  data-attributes='<?php echo esc_attr( wp_json_encode( $bpivb_attributes ) ); ?>'>
</div>
