// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// ADD THIS LINE BELOW to fix the Node v22 "exports" error
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
