# FoodAtHome - React Native Food Delivery App

Production-ready React Native (CLI) application built with TypeScript, Clean Architecture principles, Redux Toolkit, and React Navigation.

## Tech Stack

- React Native CLI (`0.84.0`)
- TypeScript
- Redux Toolkit + React Redux
- React Navigation (`native-stack` + `bottom-tabs`)
- React Native Safe Area Context
- React Native Screens
- React Native Gesture Handler

## Features

1. Authentication Flow (Dummy)
- Login screen with validation
- Signup screen with validation
- Redux async auth actions
- Stack reset behavior after auth state changes

2. Home
- Dummy location selector (3 locations)
- Product search
- Category filter chips (Milk, Fruits, Vegetables, Bakery)
- Banner slider
- Product listing using optimized `FlatList` and memoized cards

3. Product Details
- Product image, description, unit, rating, price
- Quantity selector
- Add to cart

4. Cart
- Added item list
- Increase/decrease quantity
- Remove item
- Total calculation
- Proceed to checkout

5. Checkout
- Dummy saved addresses
- Payment method selection (COD / UPI)
- Place order action

6. Orders
- Past order list
- Order status (`Delivered` / `Processing`)

7. Profile
- User info
- Saved addresses
- Logout

## Performance Notes

- `FlatList` virtualization options used on product grid
- `React.memo` used for reusable and row/list components
- `useMemo` and `useCallback` used to avoid unnecessary recalculations/rerenders
- Centralized selectors for derived product/cart data

## Project Structure

```txt
src/
├── assets/
├── components/
│   ├── cart/
│   ├── common/
│   └── home/
├── screens/
│   ├── auth/
│   ├── cart/
│   ├── home/
│   ├── orders/
│   └── profile/
├── navigation/
├── redux/
│   ├── slices/
│   ├── hooks.ts
│   └── store.ts
├── hooks/
├── services/
├── utils/
├── constants/
├── types/
└── data/
```

## Clean Architecture Decisions

- **Presentation Layer**: `screens/`, `components/`, and `navigation/`.
- **State/Application Layer**: `redux/` slices own app state and business transitions.
- **Data Layer**: `data/` contains dummy static data sources; `services/` wraps domain operations (`authService`, `orderService`).
- **Shared Core**: `types/`, `constants/`, `utils/`, and `hooks/` provide reusable abstractions.

This separation keeps modules replaceable (e.g., dummy data can be swapped with API repositories later without rewriting screens).

## Dummy Data Included

- 22 products
- 4 categories
- 3 locations
- 5 users
- 3 initial orders

## Setup

1. Install dependencies:
```bash
npm install
```

2. iOS pods:
```bash
cd ios && pod install && cd ..
```

3. Start Metro:
```bash
npm start
```

4. Run app:
```bash
npm run android
# or
npm run ios
```

## Important Notes

- No backend required.
- Authentication, checkout, and order placement are mocked with local static data/state.
- To integrate backend later, replace service implementations in `src/services` and add async data fetch slices.

## Screenshots

Add screenshots here:

- `docs/screens/login.png`
- `docs/screens/home.png`
- `docs/screens/cart.png`
- `docs/screens/checkout.png`
- `docs/screens/orders.png`
- `docs/screens/profile.png`
