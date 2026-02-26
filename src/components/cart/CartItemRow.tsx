import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Theme} from '../../constants/theme';
import {Product} from '../../types/models';
import {formatCurrency} from '../../utils/currency';
import {QuantitySelector} from '../common/QuantitySelector';

interface CartItemRowProps {
  product: Product;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export const CartItemRow = React.memo(
  ({product, quantity, onIncrease, onDecrease, onRemove}: CartItemRowProps) => {
    return (
      <View style={styles.container}>
        <Image source={{uri: product.image}} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          <View style={styles.rowFooter}>
            <QuantitySelector quantity={quantity} onIncrease={onIncrease} onDecrease={onDecrease} />
            <Pressable onPress={onRemove}>
              <Text style={styles.remove}>Remove</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: Theme.radius.sm,
  },
  content: {
    flex: 1,
    marginLeft: Theme.spacing.md,
  },
  name: {
    color: Theme.colors.textPrimary,
    fontWeight: '700',
  },
  price: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.primary,
    fontWeight: '700',
  },
  rowFooter: {
    marginTop: Theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remove: {
    color: Theme.colors.danger,
    fontWeight: '600',
  },
});
