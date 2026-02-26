import React, {useCallback, useMemo, useState} from 'react';
import {Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '../../components/common/Button';
import {Header} from '../../components/common/Header';
import {QuantitySelector} from '../../components/common/QuantitySelector';
import {Theme} from '../../constants/theme';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {addToCart} from '../../redux/slices/cartSlice';
import {selectProductById} from '../../redux/slices/productsSlice';
import {HomeStackParamList} from '../../types/navigation';
import {formatCurrency} from '../../utils/currency';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetails'>;

export const ProductDetailsScreen = ({route, navigation}: Props) => {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);

  const product = useAppSelector(state => selectProductById(state, route.params.productId));

  const totalPrice = useMemo(() => (product ? product.price * quantity : 0), [product, quantity]);

  const onAddToCart = useCallback(() => {
    if (!product) {
      return;
    }
    dispatch(addToCart({productId: product.id, quantity}));
    Alert.alert('Added to Cart', `${product.name} x ${quantity} added successfully.`);
    navigation.goBack();
  }, [dispatch, navigation, product, quantity]);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Product" onBackPress={navigation.goBack} />
        <Text style={styles.notFound}>Product not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Product Details" onBackPress={navigation.goBack} />

        <Image source={{uri: product.image}} style={styles.image} />

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.unit}>{product.unit}</Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.qtyRow}>
          <Text style={styles.qtyLabel}>Quantity</Text>
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(prev => prev + 1)}
            onDecrease={() => setQuantity(prev => (prev > 1 ? prev - 1 : prev))}
          />
        </View>

        <Button title={`Add to Cart ${formatCurrency(totalPrice)}`} onPress={onAddToCart} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxxl,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: Theme.radius.lg,
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.lg,
  },
  name: {
    fontSize: Theme.typography.h2,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  unit: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  price: {
    marginTop: Theme.spacing.sm,
    fontSize: Theme.typography.h3,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  description: {
    marginTop: Theme.spacing.md,
    lineHeight: 21,
    color: Theme.colors.textSecondary,
  },
  qtyRow: {
    marginTop: Theme.spacing.xl,
  },
  qtyLabel: {
    marginBottom: Theme.spacing.sm,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  notFound: {
    padding: Theme.spacing.lg,
    textAlign: 'center',
    color: Theme.colors.textSecondary,
  },
});
