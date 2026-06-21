/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest.mocks.ts'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@legendapp/.*|@tanstack/.*|nativewind|zustand)',
  ],
  collectCoverageFrom: [
    'src/store/auth/auth.store.ts',
    'src/store/bookmarks/bookmark.store.ts',
    'src/store/enrollment/enrollment.store.ts',
    'src/features/courses/mappers/course.mapper.ts',
    'src/services/auth/auth.service.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 90,
      lines: 70,
      statements: 70,
    },
  },
  testMatch: ['**/__tests__/**/*.(test|spec).(ts|tsx)'],
};
