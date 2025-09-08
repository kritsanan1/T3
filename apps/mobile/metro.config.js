const { getDefaultConfig } = require("expo/metro-config");
const { withMonorepoPaths } = require("@expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

module.exports = withMonorepoPaths(config, {
  monorepoRoot,
  projectRoot,
});