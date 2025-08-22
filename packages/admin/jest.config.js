const base = require("../../jest.config.base");

module.exports = {
  ...base,
  testEnvironment: "jsdom", // React يحتاج بيئة المتصفح
  displayName: "frontend",
  setupFilesAfterEnv: ["@testing-library/jest-dom"]
};
