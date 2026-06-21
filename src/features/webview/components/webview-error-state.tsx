import { Pressable, Text, View } from 'react-native';

type WebViewErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function WebViewErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Retry',
}: WebViewErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center bg-gray-50 px-6 py-12">
      <Text accessibilityRole="header" className="text-center text-xl font-semibold text-gray-900">
        {title}
      </Text>
      <Text className="mt-2 text-center text-base text-gray-600">{message}</Text>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3"
          onPress={onRetry}
        >
          <Text className="text-base font-semibold text-white">{retryLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
