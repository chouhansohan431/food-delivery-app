import React, {useCallback, useMemo} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {CompositeScreenProps} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '../../components/common/Button';
import {EmptyState} from '../../components/common/EmptyState';
import {Header} from '../../components/common/Header';
import {CartItemRow} from '../../components/cart/CartItemRow';
import {Theme} from '../../constants/theme';
import {PRODUCTS} from '../../data/products';
import {useCartSummary} from '../../hooks/useCartSummary';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {decreaseQty, increaseQty, removeFromCart} from '../../redux/slices/cartSlice';
import {MainTabParamList, RootStackParamList} from '../../types/navigation';
import {formatCurrency} from '../../utils/currency';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Cart'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const CartScreen = ({navigation}: Props) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);
  const {subtotal, deliveryFee, total} = useCartSummary();

  const enrichedCart = useMemo(
    () =>
      cartItems
        .map(item => ({
          ...item,
          product: PRODUCTS.find(product => product.id === item.productId),
        }))
        .filter(item => !!item.product),
    [cartItems],
  );

  const proceedCheckout = useCallback(() => {
    navigation.navigate('Checkout');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Cart" subtitle={`${cartItems.length} items`} />

        <FlatList
          data={enrichedCart}
          keyExtractor={item => item.productId}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <CartItemRow
              product={item.product!}
              quantity={item.quantity}
              onIncrease={() => dispatch(increaseQty(item.productId))}
              onDecrease={() => dispatch(decreaseQty(item.productId))}
              onRemove={() => dispatch(removeFromCart(item.productId))}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              title="Your cart is empty"
              subtitle="Add products from home screen to continue checkout."
            />
          }
          ListFooterComponent={
            enrichedCart.length > 0 ? (
              <View style={styles.summaryCard}>
                <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
                <SummaryRow label="Delivery" value={formatCurrency(deliveryFee)} />
                <SummaryRow label="Total" value={formatCurrency(total)} emphasize />
                <Button title="Proceed to Checkout" onPress={proceedCheckout} />
              </View>
            ) : null
          }
          contentContainerStyle={styles.contentContainer}
        />
      </View>
    </SafeAreaView>
  );
};

const SummaryRow = ({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) => (
  <View style={styles.summaryRow}>
    <Text style={[styles.summaryLabel, emphasize && styles.summaryEmphasize]}>{label}</Text>
    <Text style={[styles.summaryValue, emphasize && styles.summaryEmphasize]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  contentContainer: {
    paddingBottom: Theme.spacing.xxxl,
  },
  summaryCard: {
    marginTop: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    padding: Theme.spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  summaryLabel: {
    color: Theme.colors.textSecondary,
  },
  summaryValue: {
    color: Theme.colors.textPrimary,
    fontWeight: '600',
  },
  summaryEmphasize: {
    fontSize: Theme.typography.h3,
    color: Theme.colors.textPrimary,
    fontWeight: '800',
  },
});
