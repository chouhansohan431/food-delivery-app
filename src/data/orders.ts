import {Order} from '../types/models';

export const DUMMY_ORDERS: Order[] = [
  {
    id: 'ord-1',
    userId: 'usr-1',
    items: [
      {productId: 'prd-1', quantity: 2},
      {productId: 'prd-10', quantity: 1},
    ],
    totalAmount: 8.08,
    status: 'Delivered',
    createdAt: '2026-01-10T07:15:00Z',
    addressId: 'addr-1',
  },
  {
    id: 'ord-2',
    userId: 'usr-1',
    items: [
      {productId: 'prd-6', quantity: 1},
      {productId: 'prd-15', quantity: 2},
      {productId: 'prd-3', quantity: 1},
    ],
    totalAmount: 11.49,
    status: 'Processing',
    createdAt: '2026-02-11T06:30:00Z',
    addressId: 'addr-2',
  },
  {
    id: 'ord-3',
    userId: 'usr-2',
    items: [
      {productId: 'prd-8', quantity: 1},
      {productId: 'prd-17', quantity: 1},
    ],
    totalAmount: 8.74,
    status: 'Delivered',
    createdAt: '2026-02-18T08:05:00Z',
    addressId: 'addr-3',
  },
];
