import {Order} from '../types/models';

export interface PlaceOrderPayload {
  userId: string;
  itemCount: number;
  totalAmount: number;
  addressId: string;
  itemEntries: Array<{productId: string; quantity: number}>;
}

export const orderService = {
  placeOrder: (payload: PlaceOrderPayload): Order => {
    return {
      id: `ord-${Date.now()}`,
      userId: payload.userId,
      items: payload.itemEntries,
      totalAmount: payload.totalAmount,
      status: 'Processing',
      createdAt: new Date().toISOString(),
      addressId: payload.addressId,
    };
  },
};
