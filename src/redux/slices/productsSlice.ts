import {createSelector, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CATEGORIES} from '../../data/categories';
import {PRODUCTS} from '../../data/products';
import {CategoryType, Product} from '../../types/models';
import {RootState} from '../store';

interface ProductsState {
  allProducts: Product[];
  selectedCategory: CategoryType | 'All';
  searchText: string;
}

const initialState: ProductsState = {
  allProducts: PRODUCTS,
  selectedCategory: 'All',
  searchText: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<CategoryType | 'All'>) => {
      state.selectedCategory = action.payload;
    },
  },
});

const selectProductState = (state: RootState) => state.products;

export const selectCategories = () => CATEGORIES;

export const selectFilteredProducts = createSelector(
  [selectProductState],
  productsState => {
    const search = productsState.searchText.trim().toLowerCase();
    return productsState.allProducts.filter(product => {
      const categoryMatch =
        productsState.selectedCategory === 'All' ||
        product.category === productsState.selectedCategory;
      const searchMatch =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search);
      return categoryMatch && searchMatch;
    });
  },
);

export const selectProductById = (state: RootState, id: string) =>
  state.products.allProducts.find(item => item.id === id);

export const {setSearchText, setSelectedCategory} = productsSlice.actions;
export default productsSlice.reducer;
