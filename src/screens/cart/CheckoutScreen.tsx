import React, {useCallback, useMemo, useState} from 'react';
import {Alert, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '../../components/common/Button';
import {Header} from '../../components/common/Header';
import {Theme} from '../../constants/theme';
import {PRODUCTS} from '../../data/products';
import {SAVED_ADDRESSES} from '../../data/users';
import {useCartSummary} from '../../hooks/useCartSummary';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {clearCart} from '../../redux/slices/cartSlice';
import {addOrder} from '../../redux/slices/ordersSlice';
import {orderService} from '../../services/orderService';
import {RootStackParamList} from '../../types/navigation';
import {formatCurrency} from '../../utils/currency';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

const PAYMENT_METHODS = ['COD', 'UPI'] as const;

export const CheckoutScreen = ({navigation}: Props) => {
  const dispatch = useAppDispatch();
  const {user} = useAppSelector(state => state.auth);
  const cartItems = useAppSelector(state => state.cart.items);
  const {itemCount, subtotal, deliveryFee, total} = useCartSummary();

  const [selectedAddressId, setSelectedAddressId] = useState(SAVED_ADDRESSES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<(typeof PAYMENT_METHODS)[number]>('COD');

  const cartEntries = useMemo(
    () =>
      cartItems
        .map(item => ({...item, product: PRODUCTS.find(product => product.id === item.productId)}))
        .filter(item => !!item.product),
    [cartItems],
  );

  const onPlaceOrder = useCallback(() => {
    if (!user || cartEntries.length === 0) {
      return;
    }

    const newOrder = orderService.placeOrder({
      userId: user.id,
      itemCount,
      totalAmount: total,
      addressId: selectedAddressId,
      itemEntries: cartEntries.map(item => ({productId: item.productId, quantity: item.quantity})),
    });

    dispatch(addOrder(newOrder));
    dispatch(clearCart());

    Alert.alert('Order Placed', `Payment: ${paymentMethod}. Your order is now processing.`);
    navigation.reset({
      index: 0,
      routes: [{name: 'Main', params: {screen: 'Orders'}}],
    });
  }, [cartEntries, dispatch, itemCount, navigation, paymentMethod, selectedAddressId, total, user]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Checkout" onBackPress={navigation.goBack} />

        <Text style={styles.sectionTitle}>Select Address</Text>
        {SAVED_ADDRESSES.map(address => {
          const selected = selectedAddressId === address.id;
          return (
            <Pressable
              key={address.id}
              onPress={() => setSelectedAddressId(address.id)}
              style={[styles.selectCard, selected && styles.selectCardActive]}>
              <Text style={styles.selectLabel}>{address.label}</Text>
              <Text style={styles.selectText}>{address.fullAddress}</Text>
            </Pressable>
          );
        })}

        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.paymentRow}>
          {PAYMENT_METHODS.map(method => {
            const selected = paymentMethod === method;
            return (
              <Pressable
                key={method}
                onPress={() => setPaymentMethod(method)}
                style={[styles.paymentChip, selected && styles.paymentChipActive]}>
                <Text style={[styles.paymentText, selected && styles.paymentTextActive]}>{method}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Order Summary</Text>
        <FlatList
          data={cartEntries}
          keyExtractor={item => item.productId}
          renderItem={({item}) => (
            <View style={styles.itemRow}>
              <Text style={styles.itemLabel}>{item.product?.name} x {item.quantity}</Text>
              <Text style={styles.itemValue}>
                {formatCurrency((item.product?.price ?? 0) * item.quantity)}
              </Text>
            </View>
          )}
          ListFooterComponent={
            <View style={styles.totalBox}>
              <View style={styles.itemRow}>
                <Text style={styles.itemLabel}>Subtotal</Text>
                <Text style={styles.itemValue}>{formatCurrency(subtotal)}</Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemLabel}>Delivery Fee</Text>
                <Text style={styles.itemValue}>{formatCurrency(deliveryFee)}</Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
              </View>
            </View>
          }
        />

        <Button title="Place Order" onPress={onPlaceOrder} disabled={cartEntries.length === 0} />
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
  sectionTitle: {
    marginTop: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    fontSize: Theme.typography.body,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  selectCard: {
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    backgroundColor: Theme.colors.surface,
  },
  selectCardActive: {
    borderColor: Theme.colors.primary,
    backgroundColor: '#ECFDF3',
  },
  selectLabel: {
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    marginBottom: 2,
  },
  selectText: {
    color: Theme.colors.textSecondary,
  },
  paymentRow: {
    flexDirection: 'row',
    marginBottom: Theme.spacing.sm,
  },
  paymentChip: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.pill,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    backgroundColor: Theme.colors.surface,
    marginRight: Theme.spacing.sm,
  },
  paymentChipActive: {
    borderColor: Theme.colors.primary,
    backgroundColor: Theme.colors.primary,
  },
  paymentText: {
    color: Theme.colors.textPrimary,
    fontWeight: '600',
  },
  paymentTextActive: {
    color: Theme.colors.surface,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  itemLabel: {
    color: Theme.colors.textSecondary,
    flex: 1,
    paddingRight: Theme.spacing.sm,
  },
  itemValue: {
    color: Theme.colors.textPrimary,
    fontWeight: '600',
  },
  totalBox: {
    marginTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
    paddingTop: Theme.spacing.md,
  },
  totalLabel: {
    color: Theme.colors.textPrimary,
    fontWeight: '800',
    fontSize: Theme.typography.h3,
  },
  totalValue: {
    color: Theme.colors.primary,
    fontWeight: '800',
    fontSize: Theme.typography.h3,
  },
});
