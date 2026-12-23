const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const path = require('path');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// bpl-tools' admin stylesheet @imports Roboto and Lato from Google Fonts. The
// plugin ships both fonts (assets/admin-fonts.css), so the import is dropped.
const dropGoogleFontImports = {
  postcssPlugin: "drop-google-font-imports",
  AtRule: {
    import: (atRule) => {
      if (atRule.params.includes("fonts.googleapis.com")) {
        atRule.remove();
      }
    },
  },
};

// bpl-tools' editor stylesheet has generic rules that would restyle other plugins and the
// core editor: the .mt10 / .gap0 style spacing classes, a full-width block rule, a dashicon
// rule and a rule on the core editor canvas. Here they are limited to this plugin's own panels
// and blocks, and the canvas rule is dropped (bpl-tools is untouched).
const OWN_PANELS = ":is(.bpivbTabPanel, .bPlDropdownPopover)";
const scopeBplToolsStyles = {
  postcssPlugin: "scope-bpl-tools-styles",
  Once(root, { result }) {
    const file = String(root.source?.input?.file || result.opts?.from || "");
    if (!/bpl-tools[\\/]Components[\\/]style\.scss/.test(file)) {
      return;
    }
    root.each((node) => {
      if (node.type !== "rule") {
        return;
      }
      const selectors = node.selectors.map((selector) => {
        // The core canvas rule, and the shared icon class that recolours other plugins' icons.
        if (selector === ".edit-post-visual-editor .editor-styles-wrapper" || selector.includes("svg.bPlBlockIcon")) {
          return null;
        }
        if (/^\.(gap|mt|mb|ml|mr)\d+$/.test(selector)) {
          return OWN_PANELS + " " + selector;
        }
        if (/^(\.block-editor-block-list__block|\.wp-block)\[data-align=.?full.?\]$/.test(selector)) {
          return '.wp-block[data-type^="bpivb/"][data-align=full]';
        }
        if (selector === ".components-button.has-icon .dashicon") {
          return OWN_PANELS + " " + selector;
        }
        return selector;
      }).filter(Boolean);
      if (!selectors.length) {
        node.remove();
        return;
      }
      node.selectors = Array.from(new Set(selectors));
    });
  },
};

// bpl-tools styles for controls this plugin never renders (media area, popovers, url
// input, rate box, video modal, demos gallery). Only selectors with these names are dropped.
const UNUSED_BPL =
  /\.(bPlInspectorInfo|bPlAutoTab|rateUs|bPlCustomPopover\w*|bPlColorPopover|bPlMediaPlaceholder|bPlUrlInput|bPlMediaArea|mediaAreaContainer|mediaPlusBtn\w+|mediaButton|mediaDelete|mediaImage|bplMediaAreaErrorMessage|flex[1-6]|bPlVideoModal\w*|bPlDashboardDemosGallery|bPlDashboardButtons|bPlDashboardContainer|pricingFeatureCheck|helpItem|planBadge\.isPro|css-[a-z0-9]+-\w+|bPlButton[^\s,]*\.(?:variant-(?:secondary|danger)|outline|white|size-(?:small|medium))|helpTooltip|bPlBtnGroup|bPlNotice\.premium|bPlButton\.upgrade|bPlNowEditing|bplItemTitle|CalendarDay\w*|DayPickerNavigation\w*|bPlTabPanel\.(?:mini|small))(?![\w-])/;
const dropUnusedBplStyles = {
  postcssPlugin: "drop-unused-bpl-styles",
  Rule(rule) {
    const kept = rule.selectors.filter((selector) => !UNUSED_BPL.test(selector));
    if (!kept.length) {
      rule.remove();
    } else if (kept.length !== rule.selectors.length) {
      rule.selectors = kept;
    }
  },
  // bpl-tools folds the dashboard menu into a hamburger below a 1350px header, even on a
  // 1440px screen. This header has no upgrade button, so the menu fits down to 920px.
  AtRule: {
    container: (atRule) => {
      if (atRule.params === "(max-width: 1350px)") {
        atRule.params = "(max-width: 920px)";
      }
    },
  },
};

const withFontImportsDropped = (loader) => {
  if (typeof loader !== "object" || !loader.loader?.includes("postcss-loader")) {
    return loader;
  }
  const postcssOptions = loader.options?.postcssOptions || {};
  return {
    ...loader,
    options: {
      ...loader.options,
      postcssOptions: {
        ...postcssOptions,
        plugins: [...(postcssOptions.plugins || []), dropGoogleFontImports, scopeBplToolsStyles, dropUnusedBplStyles],
      },
    },
  };
};

const rules = [
  ...defaultConfig.module.rules.map((rule) =>
    Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withFontImportsDropped) } : rule,
  ),
  {
    test: /bpl-tools[\\/]Admin[\\/](Pricing|FeatureCompare|DealPage)[\\/]index\.js$/,
    enforce: "pre",
    use: path.resolve(__dirname, "scripts/local-product-loader.js"),
  },
  // Listed before the wording rule, so it runs after it and sees the final strings.
  {
    test: /bpl-tools[\\/].*\.jsx?$/,
    exclude: /node_modules/,
    enforce: "pre",
    use: {
      loader: "babel-loader",
      options: {
        babelrc: false,
        configFile: false,
        parserOpts: { plugins: ["jsx"] },
        plugins: [path.resolve(__dirname, "scripts/text-domain.js")],
      },
    },
  },
  {
    test: /bpl-tools[\\/].*\.jsx?$/,
    exclude: /node_modules/,
    enforce: "pre",
    use: path.resolve(__dirname, "scripts/wording-loader.js"),
  },
];
// wp.org wants every PHP file to stop direct access, the generated *.asset.php
// files too, so each one gets the ABSPATH check in front of its return.
class AssetPhpGuard {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("AssetPhpGuard", (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: "AssetPhpGuard", stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) => {
          Object.keys(assets)
            .filter((name) => name.endsWith(".asset.php"))
            .forEach((name) => {
              const source = assets[name].source().toString();
              if (source.startsWith("<?php return")) {
                compilation.updateAsset(
                  name,
                  new sources.RawSource(source.replace("<?php ", "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ")),
                );
              }
            });
        },
      );
    });
  }
}

module.exports = {
	...defaultConfig,
	module: { ...defaultConfig.module, rules },
	// bpl-tools sits beside the plugin, so its imports must be looked up here too.
	resolve: {
		...defaultConfig.resolve,
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
		alias: { ...defaultConfig.resolve?.alias, immer: path.resolve(__dirname, 'node_modules/immer') },
	},
	entry: {
    ...defaultConfig.entry(),
		'admin/dashboard': './src/admin/dashboard.js',
    'admin-post': './src/admin/post.js'
  },
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new AssetPhpGuard()
	],
	optimization: {}
};