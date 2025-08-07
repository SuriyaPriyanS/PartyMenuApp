// metro.config.js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const path = require('path');

module.exports = mergeConfig(defaultConfig, {
  resolver: {
    extraNodeModules: {
      'react-native-screens': path.resolve(__dirname, 'src/shims/react-native-screens.js'),
    },
  },
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
        disableHermes: true, // Disable Hermes for all platforms including web
      },
    }),
  },
});
