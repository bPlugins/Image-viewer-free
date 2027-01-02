import { createInterpolateElement } from '@wordpress/element';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
const slug = 'image-viewer';

import bannerSVG from '../assets/banner.svg';

// Only these tags of a translated text become elements, everything else stays text.
const richText = (text) => {
  const plain = decodeEntities(text);
  try {
    return createInterpolateElement(plain, {
      strong: <strong />,
      code: <code />,
      // The text sits in a paragraph, where a real <pre> is not allowed.
      pre: <span style={{ display: 'block', margin: '1em 0', whiteSpace: 'pre' }} />,
    });
  } catch (err) {
    // A translation with a tag too many, which older WordPress versions stop on.
    return plain;
  }
};

// ─── Identity & shared props ──────────────────────────────────────────────────
export const dashboardInfo = (info) => {
  const { version, adminUrl = '', logo = '', deleteDataOnUninstall = false, uninstallNonce = '' } = info;

  return {
    slug,
    version,
    adminUrl,
    displayOurPlugins: false,
    deleteDataOnUninstall,
    uninstallNonce,
    name: 'All In One Image Viewer',
    displayName: 'All In One Image Viewer - Interactive Image Viewer Block',
    description:
      __("All In One Image Viewer is a WordPress Gutenberg block that lets you add interactive images with zoom, pan, image map, 360° panorama rotation, and magnify options.", "image-viewer"),
    media: {
      logo,
      thumbnail: bannerSVG,
      isYoutube: false,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: "https://bblockswp.com/demo/image-map-block-all-demos/", // the "View Demos" button
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`, // Buy Now button
    },
    freemius: {
      product_id: 21722,
      plan_id: 36243,
      public_key: "pk_7ca36303d5522e535067f3e4632f5",
    },
    startButton: {
      label: __("Start Now", "image-viewer"),
      url: `${adminUrl}post-new.php?post_type=bpivb`,
    },
  };
};

// ─── Welcome page content ─────────────────────────────────────────────────────
export const welcomeInfo = adminUrl => ({
  keywords: [__('Zoom', "image-viewer"), __('Magnify', "image-viewer"), __('Interactive Map', "image-viewer"), __('Pano or Rotation', "image-viewer")],
  keywordsLabel: __('Interactive Modes', "image-viewer"),
  gettingStarted: {
    tabs: [
      {
        key: 'gutenberg',
        label: __('Gutenberg', "image-viewer"),
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __('Insert the Block', "image-viewer"),
            body: richText(__('Click <strong>+</strong> in the editor and search for <strong>Image Viewer</strong> block.', "image-viewer")),
            link: { url: `${adminUrl}post-new.php?post_type=page`, label: __('Add New Page', "image-viewer") },
          },
          {
            num: 2,
            title: __('Select Image', "image-viewer"),
            body: __('Upload or choose an image from your Media Library.', "image-viewer"),
          },
          {
            num: 3,
            title: __('Configure Viewer', "image-viewer"),
            body: __('Choose the viewer type (Zoom, Magnify, Map, Pano or Rotation) and customize settings in the sidebar panel.', "image-viewer"),
          },
          {
            num: 4,
            title: __('Publish Page', "image-viewer"),
            body: __('Publish or update the page to see the interactive viewer live!', "image-viewer"),
          },
        ],
      },
      {
        key: 'shortcode',
        label: __('ShortCode', "image-viewer"),
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __('Create Viewer Post', "image-viewer"),
            body: richText(__('Go to <strong>All In One Image Viewer, Add New</strong> in your admin menu.', "image-viewer")),
            link: { url: `${adminUrl}post-new.php?post_type=bpivb`, label: __('Create New', "image-viewer") },
          },
          {
            num: 2,
            title: __('Build & Configure', "image-viewer"),
            body: __('Select your image and customize options in the Gutenberg block editor.', "image-viewer"),
          },
          {
            num: 3,
            title: __('Copy Shortcode', "image-viewer"),
            body: richText(__('Publish the post and copy the generated shortcode (e.g. <code>[bpivb id=123]</code>) from the list table.', "image-viewer")),
            link: { url: `${adminUrl}edit.php?post_type=bpivb`, label: __('All Image Viewers', "image-viewer") },
          },
          {
            num: 4,
            title: __('Paste Anywhere', "image-viewer"),
            body: __('Paste the shortcode into any post, page, widget, or page builder text element!', "image-viewer"),
          },
        ],
      },
      {
        key: 'elementor',
        label: __('Elementor', "image-viewer"),
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="8" y1="8" x2="8" y2="16" />
            <line x1="12" y1="8" x2="16" y2="8" />
            <line x1="12" y1="12" x2="16" y2="12" />
            <line x1="12" y1="16" x2="16" y2="16" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __('Create Viewer Post', "image-viewer"),
            body: richText(__('Go to <strong>All In One Image Viewer, Add New</strong>, configure your viewer, publish it, then copy its shortcode.', "image-viewer")),
            link: { url: `${adminUrl}post-new.php?post_type=bpivb`, label: __('Create New', "image-viewer") },
          },
          {
            num: 2,
            title: __('Edit with Elementor', "image-viewer"),
            body: richText(__('Open any post or page in the <strong>Elementor</strong> editor.', "image-viewer")),
          },
          {
            num: 3,
            title: __('Add Shortcode Widget', "image-viewer"),
            body: richText(__('Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.', "image-viewer")),
          },
          {
            num: 4,
            title: __('Paste Shortcode', "image-viewer"),
            body: richText(__('Paste your viewer shortcode (e.g. <code>[bpivb id=123]</code>) into the widget input field and save your changes.', "image-viewer")),
          },
        ],
      },
      {
        key: 'php',
        label: __('PHP', "image-viewer"),
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <polyline points="9 13 7 15 9 17" />
            <polyline points="15 13 17 15 15 17" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __('Get the Viewer ID', "image-viewer"),
            body: richText(__('Go to <strong>All In One Image Viewer, All Image Viewer</strong> and note the <strong>ID</strong> of the viewer you want to embed.', "image-viewer")),
            link: { url: `${adminUrl}edit.php?post_type=bpivb`, label: __('All Image Viewers', "image-viewer") },
          },
          {
            num: 2,
            title: __('Copy PHP Function', "image-viewer"),
            body: richText(__('Copy the WordPress <code>do_shortcode</code> call: <pre><code>&lt;?php echo do_shortcode(\'[bpivb id=YOUR_ID]\'); ?&gt;</code></pre>', "image-viewer")),
          },
          {
            num: 3,
            title: __('Insert in Template', "image-viewer"),
            body: richText(__('Open your theme or template file (e.g. <code>single.php</code>, <code>page.php</code>) in an editor.', "image-viewer")),
          },
          {
            num: 4,
            title: __('Replace ID & Save', "image-viewer"),
            body: richText(__('Paste the code where the viewer should appear and replace <code>YOUR_ID</code> with your actual viewer ID.', "image-viewer")),
          },
        ],
      },
    ],
  },
  changelogs: [
    {
      version: '1.1.5',
      type: 'update',
      list: [
        __("Security: The panorama image proxy serves visitors only for published content written by an editor or administrator and for your templates and widgets. Without a signature only editors and administrators can use it.", "image-viewer"),
        __("Security: The list of image viewers in the REST API is only for people who can edit them.", "image-viewer"),
        __("Fix: Opening a post with the block no longer marks it as changed.", "image-viewer"),
        __("Fix: The same viewer can be shown twice on one page.", "image-viewer"),
        __("Fix: One block with broken settings no longer stops the other viewers on the page.", "image-viewer"),
        __("Fix: Images use their alt text.", "image-viewer"),
        __("Fix: Editor settings panels of other blocks are left alone.", "image-viewer"),
        __("Fix: The plugin no longer keeps unused panorama cache rows in the database.", "image-viewer"),
        __("Fix: The plugin no longer changes how your theme scrolls, except sideways while the magnifier lens is open, or the icons of other blocks.", "image-viewer"),
        __("Tweak: Updated Immer, Panzoom and React Router.", "image-viewer"),
        __('Tweak: Removed the bundled Freemius SDK, so there is no opt-in screen.', "image-viewer"),
        __('Security: The magnifier lens is built without HTML strings, so an image address with quotes can no longer add markup to the page.', "image-viewer"),
        __('Tweak: Class names in the magnifier, image map editor and viewer switcher start with bpivb-, so themes and other plugins cannot restyle them by accident.', "image-viewer"),
        __('Tweak: The magnifier script no longer takes over the jQuery magnify method of other plugins.', "image-viewer"),
        __('Tweak: Removed unused styles and the unused Panzoom and wp-api scripts, so pages load less.', "image-viewer"),
        __('Tweak: The old Freemius cleanup now runs once instead of on every admin page.', "image-viewer"),
        __("Fix: The Pro version can be switched on while this plugin is active, and a Pro folder with another name no longer stops the site.", "image-viewer"),
        __("Fix: Panoramas that are not twice as wide as high fill the whole view again, as in 1.1.4.", "image-viewer"),
        __("Fix: Selecting, moving or adding a map area no longer undoes the link, title or place of another area.", "image-viewer"),
        __("Fix: Switching the viewer type keeps the settings of every type.", "image-viewer"),
        __("Fix: The magnifier no longer stops the touch menus of themes and other plugins.", "image-viewer"),
        __("Fix: Viewers work when a speed plugin joins or delays the scripts, and panoramas from other sites load on cached pages and with plain permalinks.", "image-viewer"),
        __("Fix: The page scrolls over an image that has zoom and pan turned off.", "image-viewer"),
        __("Fix: The shortcode shows a viewer that sits inside a group or column.", "image-viewer"),
        __("New: The zoom viewer works with the keyboard, and map areas show where the keyboard focus is.", "image-viewer"),
        __("Tweak: The magnifier uses the full size of the image in the lens until you type your own sizes. The 500 by 500 pixels that were filled in before left the image squashed with no zoom.", "image-viewer"),
        __("Tweak: The sample photo of blocks without an image is a new one that ships with the plugin.", "image-viewer"),
        __("Tweak: The refund texts on the Pricing and Feature Comparison pages match our refund policy.", "image-viewer"),
        __("Fix: Pages with a panorama from another website load faster and send fewer requests: a copy of the image is kept for up to 12 hours.", "image-viewer"),
        __("Fix: Links of map areas can no longer cover the page outside the image, long titles of map areas wrap instead of running off the side, and image borders are at most 100px wide.", "image-viewer"),
        __("Fix: Map area links to page anchors, relative addresses and text message (sms) numbers work.", "image-viewer"),
        __("Fix: A panorama with a height in percent, or without a height, is shown instead of staying empty.", "image-viewer"),
        __("Fix: Redo works again after undoing a change in a new block.", "image-viewer"),
        __("Fix: A text written in square brackets in a title or alt text is shown as it is.", "image-viewer"),
        __("Fix: Text typed into a post can no longer change how another viewer on the page looks.", "image-viewer"),
        __("Tweak: Panoramas and map markers do not move on their own for visitors who asked their device for less motion.", "image-viewer"),
        __("Tweak: The 360° panorama tour pattern shows its zoom and full screen buttons.", "image-viewer"),
        __("Fix: The magnifier works when the mouse is at the left or top edge of the page.", "image-viewer"),
        __("Fix: A map area you add is selected right away, so its settings are the ones you change.", "image-viewer"),
        __("Security: Translated texts on the Help page are shown as text, not as HTML.", "image-viewer"),
        __("Fix: On phones, one finger on a zoom image scrolls the page until the image is zoomed in.", "image-viewer"),
        __("Fix: On phones, the magnifier opens under the finger also when the page moved while it was loading.", "image-viewer"),
        __("Security: Translated texts in the panorama viewer are shown as text, not as HTML.", "image-viewer"),
        __("Fix: The tabs on the Help page show their text in right-to-left languages.", "image-viewer"),
        __("Fix: Map area links with a port number, such as example.com:8080/page, work.", "image-viewer"),
        __("Security: Text typed into block markup can no longer add its own CSS to the page, and map areas open only in the same or a new tab.", "image-viewer"),
        __("Security: Image map links accept only web, email and phone addresses.", "image-viewer"),
        __("Fix: Switching the viewer type to Map keeps the areas you already drew.", "image-viewer"),
        __("Fix: Deleting the plugin with data removal on now removes trashed viewers too, also when several plugins are deleted at once.", "image-viewer"),
        __("Fix: More editor and shortcode texts can be translated.", "image-viewer"),
        __("Tweak: The dashboard menu stays in one row on laptop screens.", "image-viewer"),
        __("Security: Map area colors and borders can no longer load files from other sites.", "image-viewer"),
        __("Tweak: Removed unused font files to make the plugin smaller.", "image-viewer"),
        __("Fix: A new image map no longer links the whole image to bplugins.com before an area is set.", "image-viewer"),
        __("Fix: Most image map areas made with version 1.0.10 or older show in their saved place again.", "image-viewer"),
        __("Fix: \"Free\" and \"Pro\" on the Feature Comparison page can be translated.", "image-viewer"),
        __("Fix: The ready-made patterns keep their viewer when a translated text holds special characters.", "image-viewer"),
        __("Fix: Switching on Pro beside two copies of this plugin no longer shows an error on the next admin page.", "image-viewer"),
        __("Fix: A map area you add starts small near the top left corner of the image, so it no longer sits outside the image or hides the area before it.", "image-viewer"),
        __("Fix: A zoom image with the Out Side setting and a start scale above 1 starts in the middle, also with one axis switched off.", "image-viewer"),
        __("Tweak: The mouse wheel zooms faster, and the Step setting makes a clear difference.", "image-viewer"),
        __("Tweak: A panorama narrower than the page sits in the middle.", "image-viewer"),
        __("Tweak: A new zoom block starts with an empty border setting. Picking a colour draws the border.", "image-viewer"),
        __("Tweak: A panorama without an image shows a sample 360° photo.", "image-viewer"),
        __("Fix: In the editor, the Contain setting of a zoom image works as on the page. Out Side keeps the whole box covered, In Side keeps the image inside the box.", "image-viewer"),
        __("Fix: Switching on Disable Zoom in the editor puts a zoomed image back to its start scale.", "image-viewer"),
        __("Fix: The first map area of a new block also starts small near the top left corner, instead of covering the whole image.", "image-viewer"),
        __("Fix: Circle, hexagon and octagon map areas keep their shape for clicks when the area is hidden on the page.", "image-viewer"),
        __("Tweak: The magnifier switch \"Shadow Inset?\" is now called \"Inner Shadow\", which is what it adds.", "image-viewer"),
      ],
    },
    {
      version: '1.1.4',
      type: 'update',
      list: [
        __("Tweak: Added an offers page to the plugin menu.", "image-viewer"),
      ],
    },
    {
      type: 'fix',
      version: '1.1.3',
      list: [
        __("Fix: Plugins screen: the free plugin's action links no longer appear on the Pro plugin's row.", "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.1.2',
      list: [
        __('Tweak: Admin UI styling enhancements and maintenance updates.', "image-viewer"),
        __('Tweak: Compatibility verification with the latest WordPress releases.', "image-viewer"),
      ],
    },
    {
      type: 'fix',
      version: '1.1.1',
      list: [
        __('Security: The panorama image proxy now only serves images the block itself references (signed requests); hardened block CSS output.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.1.0',
      list: [
        __('New: Four ready-made sections, one for each viewer type: Zoom, Magnify, Image Map and 360° Rotation.', "image-viewer"),
        __('Fixed: The 360° panorama showed nothing to visitors on a published page.', "image-viewer"),
        __('Fixed: The bundled 360° panorama tour section was blank.', "image-viewer"),
        __('Fixed: The panorama placeholder was almost all sky.', "image-viewer"),
        __('Fixed: The panorama tour section had its control bar switched off and sat at content width.', "image-viewer"),
        __('Fixed: The block now has a working preview in the inserter.', "image-viewer"),
        __('Improved: Placeholder images are drawn inline, so they never 404 and add no outbound request.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.10',
      list: [
        __('Fixed: Block styles could load from cache after an update: stylesheets now version with the build.', "image-viewer"),
        __('Fixed: Theme switcher alignment inside the block toolbar.', "image-viewer"),
        __('Improved: Plugin data cleanup on delete now runs through a dedicated uninstall handler.', "image-viewer"),
        __('Improved: Shortcodes now preview unpublished viewers for editors, and the list table flags a shortcode that is not live yet.', "image-viewer"),
        __('Improved: Clearer shortcode messages for a missing or wrong ID, shown to editors only.', "image-viewer"),
      ],
    },
    {
      type: 'new',
      version: '1.0.9',
      list: [
        __('Admin Dashboard: Banner Update.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.8',
      list: [
        __('Fixed XSS security vulnerability.', "image-viewer"),
        __('Improved i18n translations and labels.', "image-viewer"),
        __('Resolved namespace conflicts.', "image-viewer"),
        __('Code cleanup and performance improvements.', "image-viewer"),
        __('Fixed caching-related performance issues.', "image-viewer"),
        __('Admin dashboard improvements.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.7',
      list: [
        __('Updated API version for improved performance and compatibility.', "image-viewer"),
        __('Improved notice modal UI with a new modern design style.', "image-viewer"),
        __('Fixed naming consistency issues across the plugin for improved clarity and uniform structure.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.6',
      list: [
        __('Updated shortcode UI for better usability', "image-viewer"),
        __('Removed block preview and added Theme Switcher', "image-viewer"),
      ],
    },
    {
      type: 'new',
      version: '1.0.5',
      list: [
        __('Maintenance update.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.4',
      list: [
        __('Fixed the scroll wheel issue.', "image-viewer"),
        __('Fixed the image cropping issue.', "image-viewer"),
      ],
    },
    {
      type: 'new',
      version: '1.0.3',
      list: [
        __('Added New Eight Style (Pro)', "image-viewer"),
        __('Added ShortCode and Admin Dashboard.', "image-viewer"),
      ],
    },
    {
      type: 'new',
      version: '1.0.2',
      list: [
        __('Added default image.', "image-viewer"),
      ],
    },
    {
      type: 'update',
      version: '1.0.1',
      list: [
        __('Changed plugin display name, block name, updated banner, and updated feature map.', "image-viewer"),
      ],
    },
    {
      type: 'new',
      version: '1.0.0',
      list: [
        __('Initial Release', "image-viewer"),
      ],
    },
  ],
});

// ─── Demos page ───────────────────────────────────────────────────────────────
export const demoInfo = {
  allInOneLabel: __('See All Demos', "image-viewer"),
  allInOneLink: 'https://bblockswp.com/demo/image-map-block-all-demos/',
  demos: [
    {
      icon: '',
      title: __('All In One Image Viewer - Zoom', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewer-block-zoom/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Magnify', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewer-magnify/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Map', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-map/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Pano Or Rotation', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewer-pano-or-rotation/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Interactive Image Accordion (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewer-interactive-image-accordion/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Transform Image (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-transform/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Masking (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-masking/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Image Comparison Slider (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-comparison-slider/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Image Viewport (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-image-viewport/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Multi Image Overlay (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-multi-image-overlay/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Hotspot Annotations (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-hotspot-annotation/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Zoom & Pan Viewer (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-zoom-pan-viewer/',
    },
    {
      icon: '',
      title: __('All In One Image Viewer - Image Aspect Ratio (Pro)', "image-viewer"),
      type: 'iframe',
      url: 'https://bblockswp.com/demo/all-in-one-image-viewers-blocks-image-aspect-ratio/',
    },
  ],
};

// ─── Pricing page ─────────────────────────────────────────────────────────────
export const pricingInfo = {
  pluginId: 21722,
  planId: 36243,
  licenses: [
    1,
    3,
    null
  ],
  button: {
    label: __('Buy Now', "image-viewer")
  },
  featured: {
    selected: 3,
    text: __('Recommended', "image-viewer"),
  }
};

// ─── Settings page ────────────────────────────────────────────────────────────
export const settingsInfo = {
  ajaxAction: 'bpivbSaveUninstallOption',
  cleanupItems: [
    __('All saved Image Viewers (bpivb post type) and their revisions', "image-viewer"),
    __('Plugin settings and options', "image-viewer"),
  ],
};
