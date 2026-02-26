import {createSelector, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../store';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{productId: string; quantity: number}>) => {
      const existing = state.items.find(item => item.productId === action.payload.productId);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    increaseQty: (state, action: PayloadAction<string>) => {
      const target = state.items.find(item => item.productId === action.payload);
      if (target) {
        target.quantity += 1;
      }
    },
    decreaseQty: (state, action: PayloadAction<string>) => {
      const target = state.items.find(item => item.productId === action.payload);
      if (!target) {
        return;
      }
      if (target.quantity <= 1) {
        state.items = state.items.filter(item => item.productId !== action.payload);
      } else {
        target.quantity -= 1;
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
    },
    clearCart: state => {
      state.items = [];
    },
  },
});

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = createSelector(selectCartItems, items =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const {addToCart, increaseQty, decreaseQty, removeFromCart, clearCart} =
  cartSlice.actions;

export default cartSlice.reducer;
