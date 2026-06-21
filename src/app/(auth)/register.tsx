import { Link } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthFormInput } from '@/features/auth/components/auth-form-input';
import { AuthSubmitButton } from '@/features/auth/components/auth-submit-button';
import { useRegister } from '@/features/auth/hooks/use-register';

export default function RegisterScreen() {
  const { form, onSubmit, apiError, isSubmitting } = useRegister();
  const { control } = form;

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
            <Text className="text-2xl font-bold text-gray-900">Create account</Text>
            <Text className="mt-2 text-base text-gray-600">Register to get started with house_of_ed</Text>
          </View>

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
            name="firstName"
            label="First Name"
            autoCapitalize="words"
            autoComplete="given-name"
            textContentType="givenName"
          />
          <AuthFormInput
            control={control}
            name="lastName"
            label="Last Name"
            autoCapitalize="words"
            autoComplete="family-name"
            textContentType="familyName"
          />
          <AuthFormInput
            control={control}
            name="username"
            label="Username"
            autoComplete="username"
            textContentType="username"
          />
          <AuthFormInput
            control={control}
            name="email"
            label="Email"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />
          <AuthFormInput
            control={control}
            name="password"
            label="Password"
            autoComplete="new-password"
            secureTextEntry
            textContentType="newPassword"
          />

          <AuthSubmitButton label="Create account" loading={isSubmitting} onPress={onSubmit} />

          <View className="mt-6 flex-row justify-center">
            <Text className="text-sm text-gray-600">Already have an account? </Text>
            <Link href="/(auth)/login" className="text-sm font-semibold text-blue-600">
              Sign in
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
