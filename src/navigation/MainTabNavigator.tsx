import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../constants/theme';
import {CartScreen} from '../screens/cart/CartScreen';
import {OrdersScreen} from '../screens/orders/OrdersScreen';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
import {MainTabParamList} from '../types/navigation';
import {HomeStackNavigator} from './HomeStackNavigator';
import {CategoriesScreen} from '../screens/categories/CategoriesScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: Theme.colors.primary,
        tabBarInactiveTintColor: Theme.colors.tabInactive,
        tabBarLabelStyle: {fontWeight: '600'},
        tabBarStyle: {
          borderTopColor: Theme.colors.border,
          backgroundColor: Theme.colors.surface,
        },
        tabBarIcon: ({color, size}) => {
          let iconName: string = 'home-outline';
          switch (route.name) {
            case 'HomeTab':
              iconName = 'home-outline';
              break;
            case 'Categories':
              iconName = 'grid-outline';
              break;
            case 'Cart':
              iconName = 'cart-outline';
              break;
            case 'Orders':
              iconName = 'receipt-outline';
              break;
            case 'Profile':
              iconName = 'person-outline';
              break;
          }
          return <Ionicons name={iconName} size={size + 2} color={color} />;
        },
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{title: 'Home'}}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{title: 'Categories'}}
      />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
