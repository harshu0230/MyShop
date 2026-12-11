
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
];

const ProductListScreen = () => {
  const {addToCart} = useCart();

  return (
    <View style={styles.container}>
      <Header title="Our Products" />

      <ScrollView>
        {products.length === 0 ? (
          <Text style={styles.empty}>No products available</Text>
        ) : (
          products.map(item => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              onAddToCart={() => {
                addToCart(item);
                Alert.alert('Success', `${item.name} added to cart!`);
              }}
            />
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
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 18,
    color: '#555',
  },
});

export default ProductListScreen;
