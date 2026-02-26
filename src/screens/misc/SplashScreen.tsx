import React from 'react';
import {ActivityIndicator, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';

export const SplashScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.logoCircle}>
          <Ionicons name="cart-outline" size={40} color={Theme.colors.surface} />
        </View>
        <Text style={styles.title}>FoodAtHome</Text>
        <Text style={styles.subtitle}>Daily essentials, delivered fresh every morning.</Text>
        <ActivityIndicator size="small" color={Theme.colors.surface} style={styles.loader} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.primary,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.lg,
  },
  title: {
    fontSize: Theme.typography.h1,
    fontWeight: '800',
    color: Theme.colors.surface,
  },
  subtitle: {
    marginTop: Theme.spacing.sm,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  loader: {
    marginTop: Theme.spacing.xl,
  },
});

