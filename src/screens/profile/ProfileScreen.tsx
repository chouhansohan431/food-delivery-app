import React, {useCallback} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {Button} from '../../components/common/Button';
import {Card} from '../../components/common/Card';
import {Header} from '../../components/common/Header';
import {Theme} from '../../constants/theme';
import {SAVED_ADDRESSES} from '../../data/users';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {logout} from '../../redux/slices/authSlice';
import {clearCart} from '../../redux/slices/cartSlice';
import {MainTabParamList} from '../../types/navigation';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

export const ProfileScreen = ({}: Props) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);

  const onLogout = useCallback(() => {
    dispatch(clearCart());
    dispatch(logout());
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Profile" />

        <Card>
          <Text style={styles.name}>{user?.name ?? 'Guest User'}</Text>
          <Text style={styles.email}>{user?.email ?? 'guest@example.com'}</Text>
          <Text style={styles.phone}>{user?.phone ?? 'N/A'}</Text>
        </Card>

        <Text style={styles.sectionTitle}>Saved Addresses</Text>
        <FlatList
          data={SAVED_ADDRESSES}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <Card style={styles.addressCard}>
              <Text style={styles.addressLabel}>{item.label}</Text>
              <Text style={styles.addressText}>{item.fullAddress}</Text>
            </Card>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.addressList}
        />

        <Button title="Logout" variant="outline" onPress={onLogout} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.lg,
  },
  name: {
    fontSize: Theme.typography.h2,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  email: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  phone: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  sectionTitle: {
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  addressList: {
    paddingBottom: Theme.spacing.md,
  },
  addressCard: {
    marginBottom: Theme.spacing.sm,
  },
  addressLabel: {
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  addressText: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
});
