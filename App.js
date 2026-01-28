import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const Tab = createBottomTabNavigator();

function AppContent() {
  const { theme, isDark } = useTheme();

  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarStyle: {
              backgroundColor: theme.tabBar,
              borderTopWidth: 0,
              height: 70,
              paddingBottom: 20,
              paddingTop: 10,
            },
            tabBarActiveTintColor: '#fff',
            tabBarInactiveTintColor: theme.tabBarInactive,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: focused ? '#333' : 'transparent',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Ionicons name="home" size={22} color={color} />
                </View>
              ),
            }}
          />
          <Tab.Screen
            name="Transactions"
            component={TransactionsScreen}
            options={{
              tabBarIcon: ({ color }) => (
                <Ionicons name="swap-horizontal" size={22} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Transfer"
            component={TransactionsScreen}
            options={{
              tabBarIcon: ({ color }) => (
                <Ionicons name="arrow-up" size={22} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Cards"
            component={TransactionsScreen}
            options={{
              tabBarIcon: ({ color }) => (
                <Ionicons name="card" size={22} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

