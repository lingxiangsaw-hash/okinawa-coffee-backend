import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import HomeScreen from '../screens/Home/HomeScreen';
import MenuScreen from '../screens/Menu/MenuScreen';
import RewardsScreen from '../screens/Rewards/RewardsScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import CartFab from '../components/CartFab';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: 'home-outline',
  Menu: 'cafe-outline',
  Rewards: 'star-outline',
  Orders: 'receipt-outline',
  Profile: 'person-outline',
};

export default function MainTabs({ navigation }) {
  return (
    // This outer View lets the floating cart button sit on top of the tab
    // navigator, above the tab bar, regardless of which tab is active.
    <View style={styles.wrap}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.espresso,
          tabBarInactiveTintColor: '#A8917E',
          tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.line },
          tabBarLabelStyle: { fontSize: 10.5, fontWeight: '600' },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={ICONS[route.name]} color={color} size={size ? size - 2 : 20} />
          ),
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Menu" component={MenuScreen} />
        <Tab.Screen name="Rewards" component={RewardsScreen} />
        <Tab.Screen name="Orders" component={OrdersScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
      <CartFab navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
});
