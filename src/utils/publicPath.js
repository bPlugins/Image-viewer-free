// Imported before everything else.

// A page cached under 1.1.4 or older does not load WordPress's i18n script. The texts stay English there.
window.wp = window.wp || {};
window.wp.i18n = window.wp.i18n || {
  __: (text) => text,
  sprintf: (text, ...args) => {
    let i = 0;
    return text.replace(/%(?:(\d+)\$)?[ds]/g, (match, n) => args[n ? n - 1 : i++]);
  },
};

// The panorama files and the sample photo are loaded from
// build/, and webpack would look for that beside the script, which a speed plugin may have moved.
if (window.BPIVB_REST?.build) {
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.BPIVB_REST.build;
}
