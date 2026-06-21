import { Text, View } from 'react-native';

type ProfileStatCardProps = {
  label: string;
  value: string;
};

export function ProfileStatCard({ label, value }: ProfileStatCardProps) {
  return (
    <View
      accessibilityLabel={`${label}: ${value}`}
      className="min-w-[30%] flex-1 gap-1.5 rounded-xl border border-gray-200 bg-lms-surface p-4 shadow-sm"
    >
      <Text className="text-3xl font-bold text-lms-text">{value}</Text>
      <Text className="text-sm font-medium text-lms-muted">{label}</Text>
    </View>
  );
}
