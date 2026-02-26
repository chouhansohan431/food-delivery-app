import {useMemo} from 'react';
import {PRODUCTS} from '../data/products';
import {useAppSelector} from '../redux/hooks';

export const useCartSummary = () => {
  const items = useAppSelector(state => state.cart.items);

  return useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);

    return {
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      deliveryFee: items.length ? 2.5 : 0,
      total: subtotal + (items.length ? 2.5 : 0),
    };
  }, [items]);
};
