<?php
namespace BPIVB;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Green "Upgrade" link in the plugin's admin submenu. It opens the Pricing tab of the plugin's Help & Demos dashboard, so
 * there is only one pricing page to keep up to date.
 */
class Pricing {
    const PARENT_SLUG = 'edit.php?post_type=bpivb';
    const PRICING_URL = 'edit.php?post_type=bpivb&page=image_viewer_block#/pricing';

    function __construct() {
        add_action( 'admin_menu', [ $this, 'addMenu' ], 20 );
        add_action( 'admin_enqueue_scripts', [ $this, 'menuStyle' ] );
    }

    function addMenu() {
        // No callback: WordPress then uses the slug itself as the link.
        add_submenu_page(
            self::PARENT_SLUG,
            __( 'Upgrade', 'image-viewer' ),
            '<span class="bpivb-upgrade-menu">' . esc_html__( 'Upgrade', 'image-viewer' ) . '&nbsp;&nbsp;&#x27A4;</span>',
            'manage_options',
            self::PRICING_URL
        );
    }

    /** Yellow-green for the "Upgrade" link. */
    function menuStyle() {
        wp_register_style( 'bpivb-upgrade-menu', false, [], BPIVB_PLUGIN_VERSION );
        wp_enqueue_style( 'bpivb-upgrade-menu' );
        wp_add_inline_style( 'bpivb-upgrade-menu', '#adminmenu .bpivb-upgrade-menu { color: greenyellow; }' );
    }
}
