import {Address, User} from '../types/models';

export const DUMMY_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Emma Clark',
    email: 'emma@example.com',
    password: 'password1',
    phone: '9876543210',
  },
  {
    id: 'usr-2',
    name: 'Noah Martin',
    email: 'noah@example.com',
    password: 'password2',
    phone: '9123456780',
  },
  {
    id: 'usr-3',
    name: 'Olivia Hall',
    email: 'olivia@example.com',
    password: 'password3',
    phone: '9988776655',
  },
  {
    id: 'usr-4',
    name: 'Liam Scott',
    email: 'liam@example.com',
    password: 'password4',
    phone: '9911223344',
  },
  {
    id: 'usr-5',
    name: 'Sophia Lee',
    email: 'sophia@example.com',
    password: 'password5',
    phone: '9090909090',
  },
];

export const SAVED_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullAddress: '101 Maple Street, Downtown, NY 10001',
  },
  {
    id: 'addr-2',
    label: 'Office',
    fullAddress: '80 Madison Avenue, Midtown, NY 10010',
  },
  {
    id: 'addr-3',
    label: 'Parents',
    fullAddress: '55 Elm Lane, Lakeview, NY 10021',
  },
];
