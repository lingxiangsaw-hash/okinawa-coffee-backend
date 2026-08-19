import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';

import WelcomeScreen from '../screens/Auth/WelcomeScreen';
import SignUpScreen from '../screens/Auth/SignUpScreen';
import LoginScreen from '../screens/Auth/LoginScreen';

import MainTabs from './MainTabs';
import ItemDetailScreen from '../screens/Menu/ItemDetailScreen';
import CartScreen from '../screens/Cart/CartScreen';
import CheckoutScreen from '../screens/Checkout/CheckoutScreen';
import OrderTrackingScreen from '../screens/Orders/OrderTrackingScreen';

const Stack = createNativeStackNavigator();

// A minimal native header: just a back arrow on a cream background, no title.
// Used on screens that don't already have their own custom back/close control.
const minimalHeader = {
  headerShown: true,
  headerTitle: '',
  headerShadowVisible: false,
  headerStyle: { backgroundColor: colors.cream },
  headerTintColor: colors.espresso,
};

export default function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="ItemDetail" component={ItemDetailScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name="Cart" component={CartScreen} options={{ ...minimalHeader, presentation: 'modal' }} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} options={minimalHeader} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} options={minimalHeader} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
});
