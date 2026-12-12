
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 1499,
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
    price: 1999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
  },
  {
    id: '4',
    name: 'Backpack',
    price: 999,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  },
];

function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: any) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id
          ? {...item, quantity: item.quantity + 1}
          : item
      ));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }

    Alert.alert('Success', 'Product added to cart!');
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const increaseQuantity = (id: string) => {
    setCart(cart.map(item =>
      item.id === id
        ? {...item, quantity: item.quantity + 1}
        : item
    ));
  };

  const decreaseQuantity = (id: string) => {
    setCart(cart.map(item =>
      item.id === id
        ? {...item, quantity: item.quantity - 1}
        : item
    ).filter(item => item.quantity > 0));
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>MyShop Feature and Main Version</Text>

        <TouchableOpacity onPress={() => setShowCart(!showCart)}>
          <Text style={styles.cartIcon}>
            🛒 {totalItems}
          </Text>
        </TouchableOpacity>
      </View>

      {showCart ? (
        <ScrollView>
          <Text style={styles.heading}>My Shopping Cart</Text>

          {cart.length === 0 ? (
            <Text style={styles.empty}>Your cart is empty!</Text>
          ) : (
            cart.map(item => (
              <View style={styles.cartCard} key={item.id}>
                <Image source={{uri: item.image}}
                  style={styles.cartImage} />

                <View style={{flex: 1}}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.price}>₹{item.price}</Text>

                  <View style={styles.quantityRow}>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => decreaseQuantity(item.id)}>
                      <Text>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => increaseQuantity(item.id)}>
                      <Text>+</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.remove}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

          <Text style={styles.total}>Total: ₹{totalPrice}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowCart(false)}>
            <Text style={styles.buttonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <ScrollView>
          <TextInput
            style={styles.search}
            placeholder="Search products..."
            placeholderTextColor="#888"
          />

          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>Big Shopping Sale!</Text>
            <Text style={styles.bannerSubtitle}>Get up to 50% OFF</Text>
          </View>

          <Text style={styles.heading}>Popular Products</Text>

          <View style={styles.productGrid}>
            {products.map(item => (
              <View style={styles.productCard} key={item.id}>
                <Image source={{uri: item.image}}
                  style={styles.productImage} />

                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => addToCart(item)}>
                  <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 15},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 35,
  },
  logo: {fontSize: 28, fontWeight: 'bold', color: '#2874F0'},
  cartIcon: {fontSize: 22},
  search: {
    backgroundColor: 'white', padding: 14,
    borderRadius: 10, marginTop: 20, color: '#222',
  },
  banner: {
    backgroundColor: '#2874F0', padding: 25,
    borderRadius: 12, marginTop: 20,
  },
  bannerTitle: {color: 'white', fontSize: 23, fontWeight: 'bold'},
  bannerSubtitle: {color: 'white', fontSize: 17, marginTop: 8},
  heading: {
    fontSize: 21, fontWeight: 'bold',
    color: '#222', marginTop: 25, marginBottom: 15,
  },
  productGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    backgroundColor: 'white', width: '48%',
    padding: 10, borderRadius: 12, marginBottom: 15,
  },
  productImage: {width: '100%', height: 130, borderRadius: 8},
  productName: {fontSize: 15, fontWeight: 'bold', color: '#222', marginTop: 10},
  price: {color: '#2874F0', fontSize: 17, fontWeight: 'bold', marginTop: 5},
  button: {
    backgroundColor: '#2874F0', padding: 10,
    borderRadius: 8, marginTop: 10, alignItems: 'center',
  },
  buttonText: {color: 'white', fontWeight: 'bold'},
  cartCard: {
    backgroundColor: 'white', padding: 12,
    borderRadius: 12, marginBottom: 12,
    flexDirection: 'row', gap: 12,
  },
  cartImage: {width: 100, height: 110, borderRadius: 8},
  quantityRow: {flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 15},
  qtyButton: {backgroundColor: '#E5EFFF', padding: 8, borderRadius: 6},
  quantity: {fontSize: 16, fontWeight: 'bold'},
  remove: {color: 'red', marginTop: 10, fontWeight: 'bold'},
  total: {fontSize: 22, fontWeight: 'bold', marginVertical: 20, color: '#222'},
  empty: {textAlign: 'center', marginTop: 40, fontSize: 18},
});

export default App;
