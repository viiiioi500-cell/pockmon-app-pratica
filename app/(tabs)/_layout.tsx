
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#111111',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          backgroundColor: '#111111',
          borderTopColor: '#333333',
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#777777',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Avistamentos',
        }}
      />

      <Tabs.Screen
        name="capturados"
        options={{
          title: 'Meus Pokémon',
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

