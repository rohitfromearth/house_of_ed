const mockAsyncStorage = require('@react-native-async-storage/async-storage/jest/async-storage-mock');

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

jest.mock('@/lib/storage/async-storage', () => ({
  AsyncStorage: mockAsyncStorage,
  getItem: (key: string) => mockAsyncStorage.getItem(key),
  setItem: (key: string, value: string) => mockAsyncStorage.setItem(key, value),
  removeItem: (key: string) => mockAsyncStorage.removeItem(key),
}));

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));
