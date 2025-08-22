/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleFileExtensions: ["ts", "tsx", "js", "json"],
  moduleNameMapper: {
    "^@shared/(.*)$": "<rootDir>/packages/shared/src/$1",
    "^@ui/(.*)$": "<rootDir>/packages/ui/src/$1"
  }
};
