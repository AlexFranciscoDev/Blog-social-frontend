// module.exports = {
//     transform: {
//       "^.+\\.[t|j]sx?$": "babel-jest"
//     },
//     testEnvironment: "jsdom",
//     moduleFileExtensions: ["js", "jsx"],
//   };
module.exports = {
  setupFilesAfterEnv: ['<rootDir>/setupTests.js'],
  testEnvironment: "jsdom"
};