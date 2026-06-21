import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { AuthError } from '@/services/auth/auth.errors';
import { authService } from '@/services/auth/auth.service';
import {
  registerSchema,
  type RegisterFormValues,
} from '@/features/auth/validation/register.schema';

export function useRegister() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setApiError(null);
    setIsSuccess(false);
    setIsSubmitting(true);

    try {
      await authService.register(values);
      setIsSuccess(true);
      router.replace('/(auth)/login?registered=1');
    } catch (error) {
      const message =
        error instanceof AuthError ? error.message : 'Unable to create account. Please try again.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  });

  return {
    form,
    onSubmit,
    apiError,
    isSuccess,
    isSubmitting,
  };
}
