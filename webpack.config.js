const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require("terser-webpack-plugin");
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

// bpl-tools styles for controls this plugin never renders (media area, popovers, url
// input, rate box, demos gallery, block icon colours). Only selectors with these names are dropped.
const UNUSED_BPL =
  /\.(actions|bPlDashboardPricingLoading|pricingLoadingSpinner|pricingLicenseSwitcher|pricingLicenseBtn|pricingMultiPlanFeatures|bPlDashboardFeatureCompareLoading|fcSpinner|fcPlanPro|bPlInspectorInfo|bPlAutoTab|rateUs|bPlCustomPopover\w*|bPlColorPopover|bPlMediaPlaceholder|bPlUrlInput|bPlMediaArea|mediaAreaContainer|mediaPlusBtn\w+|mediaButton|mediaDelete|mediaImage|bplMediaAreaErrorMessage|flex[1-6]|bPlBlockIcon|bPlDashboardDemosGallery|bPlDashboardButtons|bPlDashboardContainer|pricingFeatureCheck|helpItem|planBadge\.isPro|css-[a-z0-9]+-\w+|bPlButton[^\s,]*\.(?:variant-(?:secondary|danger)|outline|white|size-(?:small|medium))|helpTooltip|playBtn|bannerCaption|videoBtn|bPlBtnGroup|bPlNotice\.premium|bPlButton\.upgrade|bPlNowEditing|bplItemTitle|CalendarDay\w*|DayPickerNavigation\w*|bPlTabPanel\.(?:mini|small)|bPlColor(?:Palette|Tabs|Group\w*|Customize|Active)|changelogBadge|changelog\.fixing|(?:pricing|fc)Cycle(?:Wrap)?)(?![\w-])/;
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
  // An animation whose rule was dropped above goes too.
  OnceExit(root) {
    const used = [];
    root.walkDecls(/^animation(-name)?$/, (decl) => used.push(...decl.value.split(/[\s,]+/)));
    root.walkAtRules(/keyframes$/, (atRule) => {
      if (!used.includes(atRule.params)) {
        atRule.remove();
      }
    });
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

// The panorama library and the shared bpl-tools controls name their classes for everybody.
// Their rules are limited to this plugin's own block, panels and dashboard here. :where()
// keeps the weight of every rule as it was.
const SCOPES = [
  { file: /@photo-sphere-viewer[\\/]/, scope: ":where(.wp-block-bpivb-image-viewer-directory)" },
  { file: /bpl-tools[\\/]Components[\\/]/, scope: ":where(.bpivbTabPanel, .bpivbPopover, .bpivbProCard, .bPlDashboard)" },
];
const scopeSharedStyles = {
  postcssPlugin: "scope-shared-styles",
  Once(root) {
    const { scope } = SCOPES.find(({ file }) => file.test(root.source?.input?.file)) || {};
    if (!scope) {
      return;
    }
    root.walkRules((rule) => {
      if (!/keyframes$/.test(rule.parent.name)) {
        rule.selectors = rule.selectors.map((selector) => `${scope} ${selector.replace(/\.badge\b/, ".bpivbProBadge")}`);
      }
    });
  },
};

// Animations and style variables of the shared sources get names of this plugin, so
// another plugin with the same library cannot change them.
const ownNames = {
  postcssPlugin: "own-names",
  Once(root) {
    const names = [];
    root.walkAtRules(/keyframes$/, (atRule) => {
      if (!/^bpivb/.test(atRule.params)) {
        names.push(atRule.params);
        atRule.params = `bpivb-${atRule.params}`;
      }
    });
    const ownVariables = (text) => text.replace(/--(?:bpl-)?(accent|dashboard-)/g, "--bpivb-$1");
    root.walkDecls((decl) => {
      decl.prop = ownVariables(decl.prop);
      decl.value = ownVariables(decl.value);
      if (/^animation(-name)?$/.test(decl.prop)) {
        decl.value = decl.value.replace(/[\w-]+/g, (word) => (names.includes(word) ? `bpivb-${word}` : word));
      }
    });
  },
};

const withOwnPostcssPlugins = (loader) => {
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
        plugins: [...(postcssOptions.plugins || []), dropGoogleFontImports, scopeSharedStyles, ownNames, dropUnusedBplStyles],
      },
    },
  };
};

const rules = [
  ...defaultConfig.module.rules.map((rule) =>
    Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withOwnPostcssPlugins) } : rule,
  ),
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
	output: {
		...defaultConfig.output,
		// A new build gets a new address, so no browser keeps an old panorama file.
		chunkFilename: '[name].js?ver=[chunkhash]'
	},
	optimization: {
		// License comments stay in the scripts, so the build makes no *.LICENSE.txt files.
		minimizer: [
			new TerserPlugin({
				extractComments: false,
				terserOptions: { compress: { passes: 2 } },
			}),
		],
	},
};