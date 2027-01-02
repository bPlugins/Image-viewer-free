/**
 * Build-time wording and icons for the shared bpl-tools sources.
 *
 * bpl-tools stays untouched. The free plugin must not promise "locked" or
 * "unlocked" features, so the few lines that say so are replaced here while the
 * bundle is built. A line that is not found is skipped.
 */
const REPLACEMENTS = {
	" Upgrade or downgrade any time.": "",
	"Yes - you can upgrade any time from your account. We prorate the difference automatically.": "Yes. You can upgrade any time from your account.",
	// Refund texts follow https://bplugins.com/refund-policy/.
	"14 days money back": "14-day refund policy",
	"Risk-free purchase": "For full-price purchases",
	"Absolutely. Every plan is backed by a 14 days no-questions-asked money-back guarantee.": "Yes. You can request a refund within 14 days of a full-price purchase if the plugin does not work as described and our support team cannot fix it. Details: bplugins.com/refund-policy",
	"Upgrade to Pro for the features marked Pro and priority support, backed by a 14-day money-back guarantee.": "Upgrade to Pro for the features marked Pro and priority support.",
	// The popups open outside the settings panel, so they get a class of this plugin.
	"contentClassName='bPlDropdownPopover'": "contentClassName='bPlDropdownPopover bpivbPopover'",
	// A bare #pricing does not match a route of the hash router.
	"href='#pricing'": "href='#/pricing'",
	// Translated texts are shown as text, see richText() in src/admin/utils/data.js.
	"<p dangerouslySetInnerHTML={{ __html: sanitizeHTML(step.body) }} />": "<p>{step.body}</p>",
	"<li key={token} dangerouslySetInnerHTML={{ __html: sanitizeHTML(processItem(item)) }} />": "<li key={token}>{item}</li>",
	// The switch adds a soft shadow inside the lens; the shadow itself stays outside.
	"label={__('Shadow Inset?')}": "label={__('Inner Shadow', 'image-viewer')}",
	// Style variables of this plugin, see ownNames in webpack.config.js.
	"'--accent'": "'--bpivb-accent'",
	// Uninstall keeps the data while the Pro version is installed.
	"When enabled, every piece of %s data is wiped from your database the moment the plugin is uninstalled.":
		"When enabled, %s data is deleted when the plugin is uninstalled, unless its Pro version is still installed.",
};

// Icons and code nobody uses.
const UNUSED = [
	/export const keyIcon = [\s\S]*?<\/svg>;?/g,
	/\tasync sanitizeFile\(file\) \{[\s\S]*?\n\t\}\r?\n/,
];

module.exports = function wordingLoader(source) {
	let out = source;
	for (const [from, to] of Object.entries(REPLACEMENTS)) {
		out = out.split(from).join(to);
	}
	return UNUSED.reduce((code, pattern) => code.replace(pattern, ""), out);
};
