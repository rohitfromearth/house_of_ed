import { Link, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthFormInput } from '@/features/auth/components/auth-form-input';
import { AuthSubmitButton } from '@/features/auth/components/auth-submit-button';
import { useLogin } from '@/features/auth/hooks/use-login';

export default function LoginScreen() {
  const { form, onSubmit, apiError, isSubmitting } = useLogin();
  const { control } = form;
  const { registered } = useLocalSearchParams<{ registered?: string }>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="grow px-6 py-8"
          keyboardShouldPersistTaps="handled"
        >
          <View className="mb-8">
            <Text className="text-2xl font-bold text-gray-900">Welcome back</Text>
            <Text className="mt-2 text-base text-gray-600">Sign in to continue to house_of_ed</Text>
          </View>

          {registered === '1' ? (
            <View
              className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3"
              accessibilityRole="alert"
            >
              <Text className="text-sm text-green-700">
                Account created successfully. Please sign in to continue.
              </Text>
            </View>
          ) : null}

          {apiError ? (
            <View
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3"
              accessibilityRole="alert"
            >
              <Text className="text-sm text-red-700">{apiError}</Text>
            </View>
          ) : null}

          <AuthFormInput
            control={control}
            name="username"
            label="Username"
            autoComplete="username"
            textContentType="username"
          />
          <AuthFormInput
            control={control}
            name="password"
            label="Password"
            autoComplete="password"
            secureTextEntry
            textContentType="password"
          />

          <AuthSubmitButton label="Sign in" loading={isSubmitting} onPress={onSubmit} />

          <View className="mt-6 flex-row justify-center">
            <Text className="text-sm text-gray-600">Don&apos;t have an account? </Text>
            <Link href="/(auth)/register" className="text-sm font-semibold text-blue-600">
              Register
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
