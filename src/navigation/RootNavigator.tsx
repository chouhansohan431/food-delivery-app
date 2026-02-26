import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAuth} from '../hooks/useAuth';
import {CheckoutScreen} from '../screens/cart/CheckoutScreen';
import {RootStackParamList} from '../types/navigation';
import {AuthStackNavigator} from './AuthStackNavigator';
import {MainTabNavigator} from './MainTabNavigator';
import {SplashScreen} from '../screens/misc/SplashScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const {isAuthenticated} = useAuth();

  // Simple JS-level splash screen to show a branded screen
  // briefly while the app is booting and auth state is resolving.
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setBooted(true), 1500);
    return () => clearTimeout(timeout);
  }, []);

  if (!booted) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthStackNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
