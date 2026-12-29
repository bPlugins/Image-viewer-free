// Imported before everything else. The panorama files and the sample photo are loaded from
// build/, and webpack would look for that beside the script, which a speed plugin may have moved.
if (window.BPIVB_REST?.build) {
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.BPIVB_REST.build;
}
