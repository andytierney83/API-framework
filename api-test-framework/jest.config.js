/** 
 * Jest configuration file (JavaScript because Jest loads it before TypeScript)
 * Junior explanation: This file tells Jest "how to run our tests".
 * It says: use ts-jest to understand TypeScript files, run tests in Node.js, etc.
 */
module.exports = {
  preset: 'ts-jest',                    // tells Jest to understand .ts files
  testEnvironment: 'node',              // we are testing APIs, so Node environment
  roots: ['<rootDir>/src'],             // where to find tests
  testMatch: ['**/*.test.ts'],          // only files ending with .test.ts
  moduleFileExtensions: ['ts', 'js'],   // files Jest can import
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'], // runs before every test file
  verbose: true,                        // shows nice detailed output
  collectCoverageFrom: ['src/**/*.ts'], // for coverage reports
  coverageDirectory: 'coverage'
};