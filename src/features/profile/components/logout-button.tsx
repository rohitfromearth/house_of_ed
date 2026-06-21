import { ActivityIndicator, Pressable, Text } from 'react-native';

type LogoutButtonProps = {
  onPress: () => void;
  loading?: boolean;
};

export function LogoutButton({ onPress, loading = false }: LogoutButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Log out"
      accessibilityState={{ disabled: loading, busy: loading }}
      className={`mt-6 items-center justify-center rounded-lg border border-red-200 bg-red-50 py-3.5 ${
        loading ? 'opacity-60' : 'opacity-100'
      }`}
      disabled={loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#b91c1c" />
      ) : (
        <Text className="text-base font-semibold text-red-700">Log out</Text>
      )}
    </Pressable>
  );
}
