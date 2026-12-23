/**
 * The shared bpl-tools sources call __() without a text domain, so their strings
 * would never use this plugin's translations. This Babel plugin adds it at build time.
 */
// Position of the domain argument in each gettext function.
const DOMAIN_AT = { __: 1, _x: 2, _n: 3, _nx: 4 };

module.exports = ({ types }) => ({
	visitor: {
		CallExpression({ node }) {
			const at = DOMAIN_AT[node.callee.name];
			if (at && node.arguments.length === at) {
				node.arguments.push(types.stringLiteral("image-viewer"));
			}
		},
	},
});
