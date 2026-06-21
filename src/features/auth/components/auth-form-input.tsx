import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { Pressable, Text, TextInput, type TextInputProps, View } from 'react-native';

type AuthFormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
} & Pick<
  TextInputProps,
  'autoCapitalize' | 'autoComplete' | 'keyboardType' | 'secureTextEntry' | 'textContentType'
>;

export function AuthFormInput<T extends FieldValues>({
  control,
  name,
  label,
  autoCapitalize = 'none',
  autoComplete,
  keyboardType = 'default',
  secureTextEntry = false,
  textContentType,
}: AuthFormInputProps<T>) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = secureTextEntry;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View className="mb-4">
          <Text
            className="mb-1.5 text-sm font-medium text-gray-700"
            nativeID={`${String(name)}-label`}
          >
            {label}
          </Text>
          <View className="relative">
            <TextInput
              accessibilityLabel={label}
              accessibilityLabelledBy={`${String(name)}-label`}
              autoCapitalize={autoCapitalize}
              autoComplete={autoComplete}
              className={`rounded-lg border bg-white py-3 pl-4 text-base text-gray-900 ${
                isPasswordField ? 'pr-12' : 'pr-4'
              } ${error ? 'border-red-500' : 'border-gray-300'}`}
              keyboardType={keyboardType}
              onBlur={onBlur}
              onChangeText={onChange}
              secureTextEntry={isPasswordField && !isPasswordVisible}
              textContentType={textContentType}
              value={value}
            />
            {isPasswordField ? (
              <Pressable
                accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
                accessibilityRole="button"
                className="absolute bottom-0 right-0 top-0 items-center justify-center px-3"
                hitSlop={8}
                onPress={() => setIsPasswordVisible((visible) => !visible)}
              >
                <SymbolView
                  name={{
                    ios: isPasswordVisible ? 'eye.slash' : 'eye',
                    android: isPasswordVisible ? 'visibility_off' : 'visibility',
                    web: isPasswordVisible ? 'visibility_off' : 'visibility',
                  }}
                  size={22}
                  tintColor="#6B7280"
                />
              </Pressable>
            ) : null}
          </View>
          {error ? (
            <Text className="mt-1 text-sm text-red-500" accessibilityRole="alert">
              {error.message}
            </Text>
          ) : null}
        </View>
      )}
    />
  );
}
