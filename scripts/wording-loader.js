/**
 * Build-time wording for the shared bpl-tools sources.
 *
 * bpl-tools stays untouched. The free plugin must not promise "locked" or
 * "unlocked" features, so the few lines that say so are replaced here while the
 * bundle is built. A line that is not found is skipped.
 */
const REPLACEMENTS = {
	"Remove barriers and unlock premium features.": "See what the Pro version adds.",
	"Go %s Pro & Unlock Everything!": "Get %s Pro",
	"Ready to unlock everything?": "Want more from the plugin?",
	"See exactly what unlocks when you upgrade.": "See what Pro adds.",
	"Unlock More with Plugin Pro!": "See what Pro adds",
	"Unlock Now": "See Pro",
	" Upgrade or downgrade any time.": "",
	"Yes - you can upgrade any time from your account. We prorate the difference automatically.": "Yes. You can upgrade any time from your account.",
	// The upgrade links go to the Pricing tab (a bare #pricing never matched a
	// route of the hash router).
	// No crown beside the upgrade link; a crown reads as a locked feature.
	"{crownIcon}": "",
	"href='#pricing'": "href='#/pricing'",
	// Uninstall keeps the data while the Pro version is installed.
	"When enabled, every piece of %s data is wiped from your database the moment the plugin is uninstalled.":
		"When enabled, %s data is deleted when the plugin is uninstalled, unless its Pro version is still installed.",
};

module.exports = function wordingLoader(source) {
	let out = source;
	for (const [from, to] of Object.entries(REPLACEMENTS)) {
		out = out.split(from).join(to);
	}
	return out;
};
