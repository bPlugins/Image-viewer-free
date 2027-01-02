=== All In One Image Viewer ===
Contributors: abuhayat, bplugins, himur98
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, image zoom, image map, photo viewer, gutenberg block
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.1.5
Requires PHP: 7.4
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html

A free Gutenberg block to display images with zoom, magnify, clickable image maps, and 360° panorama rotation.

== Description ==

All In One Image Viewer is a completely free WordPress Image Viewer Plugin designed for Gutenberg. It helps you create interactive image experiences using Image Zoom, Image Magnifier, Image Map, and Image Rotation (360° panorama).

Whether you run an eCommerce store, photography portfolio, real estate website, educational platform, art galleries, media website, agency, or business website, this plugin makes it easy to display images more engagingly and interactively.

Every viewer mode and setting in this plugin is included for free.

**[Image Viewer](https://bplugins.com/products/image-viewer/)** | **[Documentation](https://bplugins.com/docs/image-viewer/)**  | [**Support**](https://bplugins.com/support/)


### Key Features

- **Four Image Viewer Modes**: Choose from Zoom, Magnify, Map, and Pano/Rotation viewer modes to display images in the most suitable way for your content.

- **Zoom Viewer with Full Controls**:  Enable or disable Pan, Zoom, X-Axis, and Y-Axis, set Start Scale, and control Zoom Step for precise image inspection.

- **Magnify Viewer Options**: Highlight specific image areas using magnification with adjustable speed and timeout settings.

- **Interactive Image Map**: Add multiple map items on an image with full control over: Link URL, Link target, Title, Width & height, Top & left positioning, Drag & drop placement for each map item.

- **Rotation Viewer**: Rotate 360° panorama images smoothly with options to: Set custom width and height, Enable or disable auto-rotation, Control auto-rotate speed, Hide or show rotation controls.

- **Shortcode & PHP Support**: Build a viewer once and embed it anywhere with `[bpivb id=123]` or `do_shortcode()`.

- **Responsive & Touch Friendly** : Works smoothly on desktop, tablet, and mobile devices, including touch gestures.

- **Unlimited Usage**: Use the Image Viewer block unlimited times across posts and pages.

- **Theme Compatibility**: Works with standard WordPress themes, classic and block.

- **Lightweight & Performance Optimized**: The 360° panorama library loads only on pages that use it.

### Why Choose All In One Image Viewer?

If you are looking for a complete Image Viewer Plugin for WordPress, this plugin provides multiple image interaction tools in a single Gutenberg block, allowing website owners to create engaging, responsive, and interactive image experiences without writing code.

Whether you need an Image Zoom Plugin, Image Magnifier, Interactive Image Map, or a 360° panorama viewer, this plugin provides everything in one free solution.

### With All In One Image Viewer, you can:

✔ Create interactive Image Zoom effects

✔ Add Image Magnifier functionality

✔ Build clickable Image Maps

✔ Rotate 360° panorama images interactively

✔ Improve image engagement and user interaction

✔ Show product photos with the block or the shortcode

✔ Display professional photography portfolios


###  How to use
- First, install the All In One Image Viewer plugin.
- Add the Image viewer block from the block category called "Image Viewer" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help, click on the Installation Tab

== External Services ==

Nothing is sent anywhere when you install or activate the plugin. The admin fonts and the sample photo ship with the plugin.

= Panorama image you add =
* When the 360° panorama view uses an image from another website, your server downloads that image so the browser can draw it. For visitors this happens in posts and viewers written by an editor or administrator, and in your templates and widgets. It also happens while a logged-in editor or administrator edits a block with such an image or views a page with it. The request uses WordPress's usual user agent, which includes your site address. In other cases, or if your server cannot fetch it, the visitor's browser loads the image from that site directly, which shares the visitor's IP address with it. Images from your Media Library are not fetched this way.
* Your server keeps a copy of a downloaded panorama for up to 12 hours in `uploads/bpivb-image-cache`, at most 100 MB in total. The copies are deleted when they expire and when you deactivate the plugin. Where WordPress cannot write files directly, no copy is kept and the image is downloaded for each visitor.
* The other viewer modes load an image from another website directly in the visitor's browser.

= Plugin dashboard (Help And Demo) =
The dashboard pages make no requests on their own: the plans and features on the Pricing pages ship with the plugin. The sites below are opened only when you click a link to them. No data about your site is sent.
* **Live demos** (`https://bblockswp.com`): only when you click **View Demos** on the Welcome tab or a demo card on the **Demos** tab. The page opens in a new browser tab on bPlugins' demo site. [Privacy Policy](https://bplugins.com/privacy-policy/).
* **Facebook group** (`https://facebook.com`): only when you click the community link in the dashboard. The group opens in a new browser tab. [Terms](https://www.facebook.com/terms.php), [Privacy Policy](https://www.facebook.com/privacy/policy/).
* **Freemius checkout** (`https://checkout.freemius.com`): only when you click a Buy or Get Pro button on the **Pricing** or **Feature Comparison** tab. The checkout opens from Freemius, and what you enter there goes to Freemius. That page loads Freemius scripts and may use Google Analytics, set by Freemius. [Terms](https://freemius.com/terms/), [Privacy Policy](https://freemius.com/privacy/).

== Third-Party Libraries ==
The license texts are in `assets/third-party-licenses.txt`.

* [Roboto](https://github.com/googlefonts/roboto-3-classic) and [Lato](https://www.latofonts.com/) fonts - SIL Open Font License 1.1 (bundled in `assets/fonts` for the plugin's admin screens, so the dashboard makes no request to Google).
* Sample photo - [WordPress Photo Directory](https://wordpress.org/photos/photo/5126afdd06/), CC0 (ships with the plugin, source in `src/assets` of the GitHub repository; shown in a new block until you pick an image).
* Sample 360° photo - [Poly Haven, Table Mountain 2](https://polyhaven.com/a/table_mountain_2), CC0 (ships with the plugin, source in `src/assets` of the GitHub repository; shown in a panorama until you pick an image).
* [Photo Sphere Viewer](https://photo-sphere-viewer.js.org/) 5 - MIT License (the 360° panorama view; bundled in `build`, loaded only on pages with a panorama).
* [Panzoom](https://github.com/timmywil/panzoom) - MIT License (the zoom viewer; compiled into the block scripts).
* jQuery Magnify (magnify.js) - adapted for this plugin, used by the magnify viewer. Bundled at `assets/js/magnify.js` with `assets/css/magnify.css`. MIT License, Copyright (c) 2014 tohodo.com. Source: https://github.com/thdoan/magnify
* [three.js](https://threejs.org/) - MIT License (3D drawing used by Photo Sphere Viewer; bundled in `build`).
* [React Router](https://github.com/remix-run/react-router) 7.18.8 - MIT License (compiled into the Help And Demo page script).
* [Immer](https://github.com/immerjs/immer) - MIT License (compiled into the block editor script).

= bpl-tools =
* **Source / GitHub:**  [**Bpl-Tools GitHub**](https://github.com/bPlugins/bpl-tools)
* **License:** [**GPL-2.0-or-later**](https://www.gnu.org/licenses/gpl-2.0.html)
* **Purpose:** Shared utility library providing admin dashboard components and common Gutenberg editor controls.
* **External Services:** None. The pages that use the library make no requests of their own; the plans and features on the Pricing pages ship with the plugin.

== Source Code ==

The non-minified source code for this plugin is on our public repository: [https://github.com/bPlugins/Image-viewer-free](https://github.com/bPlugins/Image-viewer-free)

Releases before 1.1.2 can be untagged or differ from the git tag with the same number; their exact code is in the WordPress.org SVN tags (https://plugins.svn.wordpress.org/image-viewer/tags/). Releases since 1.1.2 are tagged in the repository as vX.Y.Z, so the source of an installed version is the tag with the same number as its Stable tag. The WordPress.org package of 1.1.4 is tag v1.1.4 plus commit dc13203.

The production files in the `build/` folder are generated from the `src/` folder. The plugin imports shared components from the bpl-tools repository (https://github.com/bPlugins/bpl-tools, commit 0d99103). Clone both repositories into the same parent folder, so `bpl-tools` sits next to the plugin folder.

To build them yourself:

1. Clone the plugin repository: https://github.com/bPlugins/Image-viewer-free and check out the tag of the version you want, for example `git checkout v1.1.5`
2. Clone bpl-tools next to it and check out that commit: `git checkout 0d99103`. Do not run `npm install` in the `bpl-tools` folder
3. In the plugin folder, install dependencies: `npm ci`
4. Run the build command: `npm run build`

Build tools used: webpack through @wordpress/scripts.

== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Image viewer**
3. Click on the **Image viewer** to add the block

= Download & Upload: =
1. Download the **Image viewer** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`image-viewer.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Image viewer** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress

== Frequently Asked Questions ==

= Is Image viewer free? =

Yes. Image viewer is a completely free Gutenberg block plugin - every viewer mode and setting in it is included.

= Is there a paid version? =

Yes, as a separate Pro plugin. Nothing in this free one is locked or limited, and it works fully without Pro.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Does this block require any coding knowledge? =

No, this block is beginner-friendly and does not require any coding knowledge to use.

= Does deleting the plugin remove my viewers? =

Only if you turn that on in the plugin's Settings tab first. While the Pro version is installed they stay, because Pro uses the same viewers. On a multisite network only the current site is cleaned.

= Can I use the zoom viewer with the keyboard? =

Yes. Tab to the image, then press plus or minus to zoom, zero to reset, and the arrow keys to move around.

= Why does a panorama from another website not show in an author's post? =

For visitors, your server fetches images from other websites only for content written by an editor or administrator. This also applies to a synced pattern made by an author. In other posts the browser asks the other website directly, and many websites refuse that. Upload the image to your Media Library, or let a developer allow a website with the `bpivb_proxy_allowed_hosts` filter.

== Screenshots ==

1. Zoom Preview
2. Zoom Settings
3. Magnify Preview & Settings
4. Map Preview
5. Map Settings
6. Pano or Rotation Preview & Settings
7. Transform Image Preview & Settings (Pro)
8. Masking Preview & Settings (Pro)
9. Viewport Preview & Settings (Pro)
10. Multi Image Overlay Preview (Pro)
11. Multi Image Overlay Settings (Pro)
12. Aspect Ratio Preview (Pro)
13. Aspect Ratio Settings (Pro)
14. Hotspot Annotations Preview (Pro)
15. Hotspot Annotations General Settings (Pro)
16. Hotspot Annotations Style Settings (Pro)
17. Zoom & Pan Viewer Preview (Pro)
18. Zoom & Pan Viewer Settings (Pro)
19. Image Comparison Slider Preview (Pro)
20. Image Comparison Slider Settings (Pro)
21. Interactive Image Accordion Preview (Pro)
22. Interactive Image Accordion Settings (Pro)


== Changelog ==

= 1.1.5 - 2 January 2027 =
* Security: The panorama image proxy serves visitors only for published content written by an editor or administrator and for your templates and widgets. Without a signature only editors and administrators can use it.
* Security: The list of image viewers in the REST API is only for people who can edit them.
* Fix: Opening a post with the block no longer marks it as changed.
* Fix: The same viewer can be shown twice on one page.
* Fix: One block with broken settings no longer stops the other viewers on the page.
* Fix: Images use their alt text.
* Fix: Editor settings panels of other blocks are left alone.
* Fix: The plugin no longer keeps unused panorama cache rows in the database.
* Fix: The plugin no longer changes how your theme scrolls, except sideways while the magnifier lens is open, or the icons of other blocks.
* Tweak: Updated Immer, Panzoom and React Router.
* Security: Text typed into block markup can no longer add its own CSS to the page, and map areas open only in the same or a new tab.
* Security: Image map links accept only web, email and phone addresses.
* Fix: Switching the viewer type to Map keeps the areas you already drew.
* Fix: Deleting the plugin with data removal on now removes trashed viewers too, also when several plugins are deleted at once.
* Fix: More editor and shortcode texts can be translated.
* Tweak: The dashboard menu stays in one row on laptop screens.
* Security: Map area colors and borders can no longer load files from other sites.
* Tweak: Removed unused font files to make the plugin smaller.
* Fix: A new image map no longer links the whole image to bplugins.com before an area is set.
* Fix: Most image map areas made with version 1.0.10 or older show in their saved place again.
* Tweak: Removed the bundled Freemius SDK, so there is no opt-in screen.
* Security: The magnifier lens is built without HTML strings, so an image address with quotes can no longer add markup to the page.
* Tweak: Class names in the magnifier, image map editor and viewer switcher start with bpivb-, so themes and other plugins cannot restyle them by accident.
* Tweak: The magnifier script no longer takes over the jQuery magnify method of other plugins.
* Tweak: Removed unused styles and the unused Panzoom and wp-api scripts, so pages load less.
* Tweak: The old Freemius cleanup now runs once instead of on every admin page.
* Fix: The Pro version can be switched on while this plugin is active, and a Pro folder with another name no longer stops the site.
* Fix: Panoramas that are not twice as wide as high fill the whole view again, as in 1.1.4.
* Fix: Selecting, moving or adding a map area no longer undoes the link, title or place of another area.
* Fix: Switching the viewer type keeps the settings of every type.
* Fix: The magnifier no longer stops the touch menus of themes and other plugins.
* Fix: Viewers work when a speed plugin joins or delays the scripts, and panoramas from other sites load on cached pages and with plain permalinks.
* Fix: The page scrolls over an image that has zoom and pan turned off.
* Fix: The shortcode shows a viewer that sits inside a group or column.
* New: The zoom viewer works with the keyboard, and map areas show where the keyboard focus is.
* Tweak: The magnifier uses the full size of the image in the lens until you type your own sizes. The 500 by 500 pixels that were filled in before left the image squashed with no zoom.
* Tweak: The sample photo of blocks without an image is a new one that ships with the plugin.
* Tweak: The refund texts on the Pricing and Feature Comparison pages match our refund policy.
* Fix: Pages with a panorama from another website load faster and send fewer requests: a copy of the image is kept for up to 12 hours.
* Fix: Links of map areas can no longer cover the page outside the image, long titles of map areas wrap instead of running off the side, and image borders are at most 100px wide.
* Fix: Map area links to page anchors, relative addresses and text message (sms) numbers work.
* Fix: A panorama with a height in percent, or without a height, is shown instead of staying empty.
* Fix: Redo works again after undoing a change in a new block.
* Fix: A text written in square brackets in a title or alt text is shown as it is.
* Fix: Text typed into a post can no longer change how another viewer on the page looks.
* Tweak: Panoramas and map markers do not move on their own for visitors who asked their device for less motion.
* Tweak: The 360° panorama tour pattern shows its zoom and full screen buttons.
* Fix: The magnifier works when the mouse is at the left or top edge of the page.
* Fix: A map area you add is selected right away, so its settings are the ones you change.
* Security: Translated texts on the Help page are shown as text, not as HTML.
* Fix: On phones, one finger on a zoom image scrolls the page until the image is zoomed in.
* Fix: "Free" and "Pro" on the Feature Comparison page can be translated.
* Fix: The ready-made patterns keep their viewer when a translated text holds special characters.
* Fix: Switching on Pro beside two copies of this plugin no longer shows an error on the next admin page.
* Fix: On phones, the magnifier opens under the finger also when the page moved while it was loading.
* Security: Translated texts in the panorama viewer are shown as text, not as HTML.
* Fix: The tabs on the Help page show their text in right-to-left languages.
* Fix: Map area links with a port number, such as example.com:8080/page, work.
* Fix: A map area you add starts small near the top left corner of the image, so it no longer sits outside the image or hides the area before it.
* Fix: A zoom image with the Out Side setting and a start scale above 1 starts in the middle, also with one axis switched off.
* Tweak: The mouse wheel zooms faster, and the Step setting makes a clear difference.
* Tweak: A panorama narrower than the page sits in the middle.
* Tweak: A new zoom block starts with an empty border setting. Picking a colour draws the border.
* Tweak: A panorama without an image shows a sample 360° photo.
* Fix: In the editor, the Contain setting of a zoom image works as on the page. Out Side keeps the whole box covered, In Side keeps the image inside the box.
* Fix: Switching on Disable Zoom in the editor puts a zoomed image back to its start scale.
* Fix: The first map area of a new block also starts small near the top left corner, instead of covering the whole image.
* Fix: Circle, hexagon and octagon map areas keep their shape for clicks when the area is hidden on the page.
* Tweak: The magnifier switch "Shadow Inset?" is now called "Inner Shadow", which is what it adds.

= 1.1.4 - 2 December 2026 =
* Tweak: Added an offers page to the plugin menu.

= 1.1.3 - 1 December 2026 =
* Fix: Plugins screen: the free plugin's action links no longer appear on the Pro plugin's row.

= 1.1.2 - 17 November 2026 =
* Tweak: Admin UI styling enhancements and maintenance updates.
* Tweak: Compatibility verification with the latest WordPress releases.

= 1.1.1 - 25 October 2026 =
* Security: The panorama image proxy now only serves images the block itself references (signed requests); hardened block CSS output.

= 1.1.0 - 13 October 2026 =
* **Fixed: the 360° panorama showed nothing to visitors.** The viewer fetched its image through a REST proxy whose permission check is `current_user_can('upload_files')`, so on a published page every logged-out visitor got a 401 back and the panorama never appeared - it only ever worked for the editor who built it. The proxy exists to get around CORS, which an image from your own media library does not need, so those now go straight to the viewer. A genuinely cross-origin image still uses the proxy, and if that request is refused the viewer now tries the image directly instead of showing an empty box.
* **Fixed: the bundled 360° panorama tour section was blank.** Its inline placeholder could not pass the proxy at all - the proxy rejects anything that is not an http(s) URL, and does not accept SVG. With the change above it renders immediately.
* **Fixed: the panorama placeholder was almost all sky.** In an equirectangular image the horizon falls on the vertical middle, and the placeholder's hills sat well below it, so a visitor at eye level saw an empty blue field. It is now a two-layer ridge across the horizon, still seamless where the left and right edges meet.
* Fixed: the panorama tour section had its control bar switched off, and sat at content width rather than using the room the section gives it.
* **New - four ready-made sections, one per viewer type.** The block does four quite different things - Zoom, Magnify, Image Map and 360° Rotation - but arrives set to one of them, so most people never find the other three. Four patterns now ship under **Image Viewers** in the inserter: Product detail with zoom, Magnifier over fine detail, Interactive floor plan and 360° panorama tour.
* Each arrives finished - viewer type, size, and the settings that suit it. The floor plan comes with four clickable areas already placed, so the image map is working the moment you insert it rather than after you have drawn hotspots by hand.
* **Fixed: the block had no usable inserter preview.** Its example set two attributes the block does not have - `preview` and `columns` - so hovering it in the inserter fell back to the plain default. It now previews a working image map.
* Placeholder images are **drawn inline rather than fetched**: they never 404, they put no outbound request on the page, and because they are vector they stay sharp however far the zoom and magnify viewers are pushed. The panorama placeholder is a 2:1 strip whose left and right edges meet, which is what a 360° view needs - an ordinary photograph shows a seam.

= 1.0.10 - 9 August 2026 =
* Fixed: Block styles could load from cache after an update - stylesheets now version with the build.
* Fixed: Theme switcher alignment inside the block toolbar.
* Improved: Plugin data cleanup on delete now runs through a dedicated uninstall handler.
* Improved: Shortcodes now preview unpublished viewers for editors, and the list table flags a shortcode that is not live yet.
* Improved: Clearer shortcode messages for a missing or wrong ID, shown to editors only.

= 1.0.9 - 4 July 2026 =
* Admin Dashboard: Banner Update.

= 1.0.8 - 11 June 2026 =
* Fixed XSS security vulnerability.
* Improved i18n translations and labels.
* Resolved namespace conflicts.
* Code cleanup and performance improvements.
* Fixed caching-related performance issues.
* Admin dashboard improvements.

= 1.0.7 - 4 June 2026 =
* Updated API version for improved performance and compatibility.
* Improved notice modal UI with a new modern design style.
* Fixed naming consistency issues across the plugin for improved clarity and uniform structure.

= 1.0.6 - 18 May 2026 =
* Updated Shortcode UI for better usability.
* Removed block preview and added Theme Switcher.

= 1.0.5 - 4 March 2026 =
* Maintenance update.

= 1.0.4 - 23 February 2026 =
* Fixed the scroll wheel issue.
* Fixed the image cropping issue.


= 1.0.2 - 17 April, 2025 =
* Added default image.

= 1.0.1 - 29 June 2024 =
* Changed plugin display name, block name, updated banner, and updated feature map.

= 1.0.0 =
* Initial Release


== Upgrade Notice ==

= 1.1.5 =
Security fixes for the panorama image proxy. Please update. Clear your page cache after the update.
