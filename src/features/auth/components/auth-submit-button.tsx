import { ActivityIndicator, Pressable, Text } from 'react-native';

type AuthSubmitButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function AuthSubmitButton({
  label,
  onPress,
  loading = false,
  disabled = false,
}: AuthSubmitButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      className={`mt-2 items-center justify-center rounded-lg bg-blue-600 py-3.5 ${
        isDisabled ? 'opacity-60' : 'opacity-100'
      }`}
      disabled={isDisabled}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text className="text-base font-semibold text-white">{label}</Text>
      )}
    </Pressable>
  );
}
