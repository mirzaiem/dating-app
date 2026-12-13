import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DiscoveryScreen } from "../screens/DiscoveryScreen";
import { MatchesScreen } from "../screens/MatchesScreen";
import { MessagesScreen } from "../screens/MessagesScreen";

const Tab = createBottomTabNavigator();

export function MainTabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#e91e63",
        tabBarInactiveTintColor: "#6b6b6b",
        tabBarStyle: { borderTopColor: "#e5e5ea", borderTopWidth: 1, backgroundColor: "#ffffff" },
      }}
    >
      <Tab.Screen name="Discovery" component={DiscoveryScreen} options={{ title: "Discovery", tabBarLabel: "Discovery", tabBarIcon: ({ focused }: any) => null } as any } />
      <Tab.Screen name="Matches" component={MatchesScreen} options={{ title: "Matches" } as any } />
      <Tab.Screen name="Messages" component={MessagesScreen} options={{ title: "Messages" } as any } />
    </Tab.Navigator>
  );
}
