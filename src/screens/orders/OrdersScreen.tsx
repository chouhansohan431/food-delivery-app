import React, {useMemo} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {Card} from '../../components/common/Card';
import {EmptyState} from '../../components/common/EmptyState';
import {Header} from '../../components/common/Header';
import {Theme} from '../../constants/theme';
import {PRODUCTS} from '../../data/products';
import {useAppSelector} from '../../redux/hooks';
import {MainTabParamList} from '../../types/navigation';
import {formatCurrency} from '../../utils/currency';

type Props = BottomTabScreenProps<MainTabParamList, 'Orders'>;

export const OrdersScreen = ({}: Props) => {
  const orders = useAppSelector(state => state.orders.orders);

  const orderRows = useMemo(
    () =>
      orders.map(order => {
        const itemSummary = order.items
          .map(item => PRODUCTS.find(product => product.id === item.productId)?.name)
          .filter(Boolean)
          .slice(0, 2)
          .join(', ');

        return {
          ...order,
          itemSummary,
        };
      }),
    [orders],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="My Orders" subtitle={`${orders.length} orders`} />

        <FlatList
          data={orderRows}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <Card style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.orderId}>{item.id.toUpperCase()}</Text>
                <Text
                  style={[
                    styles.status,
                    item.status === 'Delivered' ? styles.delivered : styles.processing,
                  ]}>
                  {item.status}
                </Text>
              </View>
              <Text style={styles.itemsText}>{item.itemSummary}</Text>
              <Text style={styles.dateText}>{new Date(item.createdAt).toDateString()}</Text>
              <Text style={styles.amount}>{formatCurrency(item.totalAmount)}</Text>
            </Card>
          )}
          ListEmptyComponent={
            <EmptyState
              title="No orders yet"
              subtitle="Once you place your first order, it will appear here."
            />
          }
          contentContainerStyle={styles.content}
        />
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
  },
  content: {
    paddingBottom: Theme.spacing.xxxl,
  },
  card: {
    marginBottom: Theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  status: {
    fontWeight: '700',
  },
  delivered: {
    color: Theme.colors.success,
  },
  processing: {
    color: Theme.colors.secondary,
  },
  itemsText: {
    marginTop: Theme.spacing.sm,
    color: Theme.colors.textSecondary,
  },
  dateText: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  amount: {
    marginTop: Theme.spacing.sm,
    color: Theme.colors.primary,
    fontWeight: '800',
    fontSize: Theme.typography.h3,
  },
});
