const path = require("path");

const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = getDefaultConfig(__dirname);

// Web swaps for native-only modules. react-native-pulsar reads
// `TurboModuleRegistry.getEnforcing('RNPulsar')` at module scope, and
// react-native-web has no TurboModuleRegistry, so importing it on web threw
// before the app rendered. Redirected here rather than at each import site
// because new screens import the package directly.
const WEB_MODULE_SHIMS = {
  "react-native-pulsar": path.resolve(
    __dirname,
    "shims/react-native-pulsar.web.ts",
  ),
  "expo/internal/bundle-origin": path.resolve(
    __dirname,
    "shims/expo-bundle-origin.web.tsx",
  ),
};

const WEB_INPUT_ACCESSORY_SHIM = path.resolve(
  __dirname,
  "shims/InputAccessoryView.web.tsx",
);

const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web") {
    const shim = WEB_MODULE_SHIMS[moduleName];
    if (shim) {
      return { type: "sourceFile", filePath: shim };
    }

    if (
      moduleName === "./exports/InputAccessoryView" &&
      context.originModulePath?.includes("react-native-web")
    ) {
      return { type: "sourceFile", filePath: WEB_INPUT_ACCESSORY_SHIM };
    }
  }

  return (defaultResolveRequest ?? context.resolveRequest)(
    context,
    moduleName,
    platform,
  );
};

module.exports = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
  dtsFile: "./src/uniwind-types.d.ts",
});
