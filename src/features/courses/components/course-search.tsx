import { SymbolView } from 'expo-symbols';
import { TextInput, View } from 'react-native';

import { theme } from '@/constants/theme';

type CourseSearchProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export function CourseSearch({ value, onChangeText }: CourseSearchProps) {
  return (
    <View className="mb-5 min-h-12 flex-row items-center rounded-xl border border-gray-200 bg-lms-surface px-4 shadow-sm">
      <SymbolView
        name={{
          ios: 'magnifyingglass',
          android: 'search',
          web: 'search',
        }}
        size={20}
        tintColor={theme.colors.muted}
      />
      <TextInput
        accessibilityLabel="Search courses"
        accessibilityHint="Type to filter courses by title or description"
        autoCapitalize="none"
        autoCorrect={false}
        className="ml-3 flex-1 py-3.5 text-base text-lms-text"
        clearButtonMode="while-editing"
        placeholder="Search courses, categories..."
        placeholderTextColor={theme.colors.muted}
        returnKeyType="search"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
