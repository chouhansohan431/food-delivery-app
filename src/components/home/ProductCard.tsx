import React, {useMemo, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Theme} from '../../constants/theme';
import {QuantitySelector} from '../common/QuantitySelector';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {addToCart, decreaseQty, increaseQty, selectCartItems} from '../../redux/slices/cartSlice';
import {Product} from '../../types/models';
import {formatCurrency} from '../../utils/currency';
import {moderateScale} from '../../utils/responsive';

interface ProductCardProps {
  product: Product;
  onPress: (productId: string) => void;
}

export const ProductCard = React.memo(({product, onPress}: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const [imageError, setImageError] = useState(false);

  const quantityInCart = useMemo(
    () => cartItems.find(item => item.productId === product.id)?.quantity ?? 0,
    [cartItems, product.id],
  );

  const handleAddToCart = () => {
    dispatch(addToCart({productId: product.id, quantity: 1}));
  };

  return (
    <Pressable style={styles.card} onPress={() => onPress(product.id)}>
      {imageError ? (
        <View style={styles.fallbackImage}>
          <Ionicons name="image-outline" size={28} color={Theme.colors.textSecondary} />
        </View>
      ) : (
        <Image
          source={{uri: product.image}}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      )}
      <View style={styles.meta}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.unit}>{product.unit}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          {quantityInCart > 0 ? (
            <QuantitySelector
              quantity={quantityInCart}
              onIncrease={() => dispatch(increaseQty(product.id))}
              onDecrease={() => dispatch(decreaseQty(product.id))}
            />
          ) : (
            <Pressable style={styles.addButton} onPress={handleAddToCart}>
              <Text style={styles.addButtonText}>Add</Text>
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: Theme.spacing.xs,
    marginBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
    overflow: 'hidden',
    shadowColor: Theme.colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: moderateScale(120),
    backgroundColor: Theme.colors.background,
  },
  fallbackImage: {
    width: '100%',
    height: moderateScale(120),
    backgroundColor: Theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    padding: Theme.spacing.sm,
  },
  name: {
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  unit: {
    fontSize: Theme.typography.small,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  bottomRow: {
    marginTop: Theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: Theme.colors.primary,
    fontWeight: '700',
  },
  rating: {
    color: Theme.colors.textSecondary,
    fontSize: Theme.typography.small,
  },
  addButton: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.radius.pill,
    backgroundColor: Theme.colors.primary,
  },
  addButtonText: {
    color: Theme.colors.surface,
    fontWeight: '700',
    fontSize: Theme.typography.small,
  },
});
