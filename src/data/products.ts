import {Product} from '../types/models';

export const PRODUCTS: Product[] = [
  {id: 'prd-1', name: 'Organic Whole Milk', category: 'Milk', description: 'Fresh whole milk from grass-fed cows.', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150', price: 2.99, unit: '1 L', rating: 4.7, inStock: true},
  {id: 'prd-2', name: 'Skimmed Milk', category: 'Milk', description: 'Low fat milk, perfect for daily use.', image: 'https://images.unsplash.com/photo-1517448931760-9bf4414148c5', price: 2.49, unit: '1 L', rating: 4.5, inStock: true},
  {id: 'prd-3', name: 'Almond Milk', category: 'Milk', description: 'Unsweetened dairy-free almond milk.', image: 'https://images.unsplash.com/photo-1600788907416-456578634209', price: 3.99, unit: '1 L', rating: 4.8, inStock: true},
  {id: 'prd-4', name: 'Greek Yogurt', category: 'Milk', description: 'High-protein creamy greek yogurt.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777', price: 4.25, unit: '500 g', rating: 4.6, inStock: true},

  {id: 'prd-5', name: 'Red Apples', category: 'Fruits', description: 'Crunchy and sweet red apples.', image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce', price: 3.1, unit: '1 kg', rating: 4.4, inStock: true},
  {id: 'prd-6', name: 'Bananas', category: 'Fruits', description: 'Naturally ripened bananas.', image: 'https://images.unsplash.com/photo-1574226516831-e1dff420e37f', price: 1.8, unit: '1 dozen', rating: 4.7, inStock: true},
  {id: 'prd-7', name: 'Avocado', category: 'Fruits', description: 'Creamy Hass avocados.', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578', price: 2.2, unit: '2 pcs', rating: 4.3, inStock: true},
  {id: 'prd-8', name: 'Blueberries', category: 'Fruits', description: 'Fresh antioxidant-rich berries.', image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e', price: 4.99, unit: '250 g', rating: 4.9, inStock: true},
  {id: 'prd-9', name: 'Mangoes', category: 'Fruits', description: 'Juicy seasonal mangoes.', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078', price: 5.2, unit: '1 kg', rating: 4.6, inStock: true},

  {id: 'prd-10', name: 'Tomatoes', category: 'Vegetables', description: 'Vine-ripened fresh tomatoes.', image: 'https://images.unsplash.com/photo-1561136594-7f68413baa99', price: 2.1, unit: '1 kg', rating: 4.2, inStock: true},
  {id: 'prd-11', name: 'Potatoes', category: 'Vegetables', description: 'Farm fresh potatoes.', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655', price: 1.9, unit: '1 kg', rating: 4.1, inStock: true},
  {id: 'prd-12', name: 'Broccoli', category: 'Vegetables', description: 'Nutrient-rich green broccoli.', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc', price: 2.7, unit: '500 g', rating: 4.5, inStock: true},
  {id: 'prd-13', name: 'Spinach', category: 'Vegetables', description: 'Fresh leafy spinach bunch.', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb', price: 1.5, unit: '250 g', rating: 4.3, inStock: true},
  {id: 'prd-14', name: 'Carrots', category: 'Vegetables', description: 'Sweet crunchy carrots.', image: 'https://images.unsplash.com/photo-1447175008436-054170c2e979', price: 1.7, unit: '1 kg', rating: 4.4, inStock: true},

  {id: 'prd-15', name: 'Whole Wheat Bread', category: 'Bakery', description: 'Soft and healthy whole wheat loaf.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff', price: 2.6, unit: '1 loaf', rating: 4.5, inStock: true},
  {id: 'prd-16', name: 'Croissant', category: 'Bakery', description: 'Flaky butter croissant.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a', price: 3.3, unit: '4 pcs', rating: 4.8, inStock: true},
  {id: 'prd-17', name: 'Blueberry Muffin', category: 'Bakery', description: 'Moist muffins with blueberries.', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa', price: 3.75, unit: '4 pcs', rating: 4.7, inStock: true},
  {id: 'prd-18', name: 'Bagel Pack', category: 'Bakery', description: 'Freshly baked classic bagels.', image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec', price: 3.2, unit: '4 pcs', rating: 4.3, inStock: true},
  {id: 'prd-19', name: 'Chocolate Donut', category: 'Bakery', description: 'Rich chocolate glazed donuts.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b', price: 3.0, unit: '4 pcs', rating: 4.6, inStock: true},
  {id: 'prd-20', name: 'Paneer Cubes', category: 'Milk', description: 'High protein fresh paneer cubes.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7', price: 4.49, unit: '300 g', rating: 4.4, inStock: true},
  {id: 'prd-21', name: 'Strawberries', category: 'Fruits', description: 'Sweet ripe strawberries.', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6', price: 4.2, unit: '250 g', rating: 4.8, inStock: true},
  {id: 'prd-22', name: 'Cucumber', category: 'Vegetables', description: 'Fresh and crunchy cucumbers.', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e', price: 1.3, unit: '500 g', rating: 4.2, inStock: true},
];
