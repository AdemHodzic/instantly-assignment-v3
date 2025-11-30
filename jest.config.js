module.exports = {
  projects: [
    '<rootDir>/jest.node.config.js',
    '<rootDir>/jest.react.config.js',
  ],
  testMatch: ['<rootDir>/src/**/*.spec.ts'],
  reporters: [
    'default',
    [
      'jest-junit',
      {
        outputDirectory: 'junit-reports',
      },
    ],
  ],
};
