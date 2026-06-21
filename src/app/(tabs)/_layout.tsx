import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';

type TabIconName = {
  ios: string;
  android: string;
  web: string;
};

type TabIconConfig = {
  active: TabIconName;
  inactive: TabIconName;
};

const TAB_ICONS = {
  home: {
    active: { ios: 'house.fill', android: 'home', web: 'home' },
    inactive: { ios: 'house', android: 'home', web: 'home' },
  },
  bookmarks: {
    active: { ios: 'bookmark.fill', android: 'bookmark', web: 'bookmark' },
    inactive: { ios: 'bookmark', android: 'bookmark_border', web: 'bookmark_border' },
  },
  webview: {
    active: { ios: 'globe.americas.fill', android: 'public', web: 'public' },
    inactive: { ios: 'globe', android: 'language', web: 'language' },
  },
  profile: {
    active: { ios: 'person.fill', android: 'person', web: 'person' },
    inactive: { ios: 'person', android: 'person_outline', web: 'person_outline' },
  },
} satisfies Record<string, TabIconConfig>;

function TabBarIcon({
  active,
  inactive,
  color,
  size,
  focused,
}: TabIconConfig & { color: string; size: number; focused: boolean }) {
  const icon = focused ? active : inactive;

  return (
    <SymbolView
      name={{
        ios: icon.ios,
        android: icon.android,
        web: icon.web,
      }}
      size={size}
      tintColor={color}
    />
  );
}

function createTabBarIcon(config: TabIconConfig) {
  return function TabBarIconForRoute({
    color,
    size,
    focused,
  }: {
    color: string;
    size: number;
    focused: boolean;
  }) {
    return <TabBarIcon {...config} color={color} focused={focused} size={size} />;
  };
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: createTabBarIcon(TAB_ICONS.home),
        }}
      />
      <Tabs.Screen
        name="bookmarks"
        options={{
          title: 'Bookmarks',
          tabBarIcon: createTabBarIcon(TAB_ICONS.bookmarks),
        }}
      />
      <Tabs.Screen
        name="webview"
        options={{
          title: 'WebView',
          tabBarIcon: createTabBarIcon(TAB_ICONS.webview),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: createTabBarIcon(TAB_ICONS.profile),
        }}
      />
    </Tabs>
  );
}
