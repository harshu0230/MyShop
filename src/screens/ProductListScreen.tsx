
import React from 'react';
import {View, StyleSheet, ScrollView, Alert, Text} from 'react-native';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import {useCart, Product} from '../context/CartContext';

const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  },
  {
    id: '3',
    name: 'Running Shoes',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
  },
  {
    id: '4',
    name: 'Backpack',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  },
  {
    id: '5',
    name: 'Sunglasses',
    price: 999,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
  },
  {
    id: '6',
    name: 'Bluetooth Speaker',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
  },
  {
    id: '7',
    name: 'Digital Camera',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
  },
  {
    id: '8',
    name: 'Laptop',
    price: 45999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
  },
  {
    id: '9',
    name: 'Keyboard',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
  },
  {
    id: '10',
    name: 'Mobile Phone',
    price: 15999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
  },
];

const ProductListScreen = () => {
  const {addToCart} = useCart();

  return (
    <View style={styles.container}>
      <Header title="Our Products" />

      <ScrollView contentContainerStyle={styles.productContainer}>
        {products.length === 0 ? (
          <Text style={styles.empty}>No products available</Text>
        ) : (
          products.map(item => (
            <View key={item.id} style={styles.productWrapper}>
              <ProductCard
                name={item.name}
                price={item.price}
                image={item.image}
                onAddToCart={() => {
                  addToCart(item);
                  Alert.alert('Success', `${item.name} added to cart!`);
                }}
              />
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  productContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  productWrapper: {
    width: '48%',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 18,
    color: '#555',
  },
});

export default ProductListScreen;
