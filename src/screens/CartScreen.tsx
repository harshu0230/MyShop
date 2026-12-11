
import React from 'react';
import {View, Text, StyleSheet, ScrollView, Image, TouchableOpacity} from 'react-native';
import Header from '../components/Header';
import {useCart} from '../context/CartContext';

const CartScreen = () => {
  const {cart, removeFromCart} = useCart();

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <View style={styles.container}>
      <Header title="My Cart" />

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty!</Text>
      ) : (
        <ScrollView>
          {cart.map(item => (
            <View key={item.id} style={styles.card}>
              <Image source={{uri: item.image}} style={styles.image} />

              <View style={styles.details}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <Text style={styles.total}>Total: ₹{totalPrice}</Text>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 20,
    color: 'gray',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 10,
    marginVertical: 8,
    borderRadius: 10,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
  details: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },
  price: {
    fontSize: 16,
    marginVertical: 5,
    color: '#2874F0',
  },
  removeButton: {
    backgroundColor: 'red',
    padding: 7,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  removeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  total: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 20,
    color: '#222',
  },
});

export default CartScreen;

