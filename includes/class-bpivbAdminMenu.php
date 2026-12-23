<?php

if (! defined('ABSPATH')) {
  exit;
}

class bpivbFreeAdminMenu {

//constructor
	public function __construct() {
		add_action( 'admin_menu', [ $this, 'bpivb_AdminMenu_Create' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'bpivb_highlightHelpDemoMenu' ] );
	}


	/**
	 * Color the "Help & Demos" submenu link so it stands out in the sidebar, the same
	 * treatment Image Gallery and Testimonials Block give theirs. Added on every admin
	 * screen since the sidebar is on every one.
	 */
	function bpivb_highlightHelpDemoMenu() {
		$link = '#adminmenu a[href$="page=image_viewer_block"]';
		$css  = "$link, $link *, $link:hover, $link:hover *, $link:focus, $link:focus *, "
			. '#adminmenu li.current a[href$="page=image_viewer_block"], '
			. '#adminmenu li.current a[href$="page=image_viewer_block"] * { color: #f18500 !important; }';

		wp_register_style( 'bpivb-admin-menu', false, [], BPIVB_PLUGIN_VERSION );
		wp_enqueue_style( 'bpivb-admin-menu' );
		wp_add_inline_style( 'bpivb-admin-menu', $css );
	}

//admin menu and submenu create function
public function bpivb_AdminMenu_Create() {
      add_submenu_page(
        'edit.php?post_type=bpivb',
        __('Help - bPlugins', 'image-viewer'),
        __('Help And Demo', 'image-viewer'),
        'manage_options',
        'image_viewer_block',
        [$this, 'renderDashboardPage']
      );
	}

//dashboard page render
	public function renderDashboardPage(){?>
    <div id='bpivbDashboard' data-info='<?php echo esc_attr( wp_json_encode( [
             'version'   => BPIVB_PLUGIN_VERSION,
             'adminUrl'  => admin_url(),
             'logo'      => BPIVB_DIR . 'assets/icon.svg',
             'deleteDataOnUninstall' => bpivbFreeOptions::deleteDataOnUninstall(),
             'uninstallNonce' => wp_create_nonce( bpivbFreeOptions::NONCE_ACTION ),
              ] ) ); ?>' >
    </div>
	<?php
	}


  }
  new bpivbFreeAdminMenu();

