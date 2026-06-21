import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { AuthError } from '@/services/auth/auth.errors';
import { authService } from '@/services/auth/auth.service';
import { loginSchema, type LoginFormValues } from '@/features/auth/validation/login.schema';

export function useLogin() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setApiError(null);
    setIsSubmitting(true);

    try {
      await authService.login(values);
      router.replace('/(tabs)/home');
    } catch (error) {
      const message =
        error instanceof AuthError ? error.message : 'Unable to sign in. Please try again.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  });

  return {
    form,
    onSubmit,
    apiError,
    isSubmitting,
  };
}
