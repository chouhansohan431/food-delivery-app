import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {DUMMY_ORDERS} from '../../data/orders';
import {Order} from '../../types/models';

interface OrdersState {
  orders: Order[];
}

const initialState: OrdersState = {
  orders: DUMMY_ORDERS,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    },
  },
});

export const {addOrder} = ordersSlice.actions;
export default ordersSlice.reducer;
