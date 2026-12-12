
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Header from '../components/Header';
import PriceSection from '../components/PriceSection';
import CustomButton from '../components/CustomButton';

const ProductDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Header title="Product Details" />

      <Text style={styles.name}>Wireless Headphones</Text>

      <PriceSection price={1999} oldPrice={2999} />

      <CustomButton
        title="Add to Cart"
        onPress={() => console.log('Product added to cart')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },
});

export default ProductDetailsScreen;
