
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type HeaderProps = {
  title: string;
  cartCount?: number;
  onCartPress?: () => void;
};

const Header = ({
  title,
  cartCount = 0,
  onCartPress,
}: HeaderProps) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>

      {onCartPress && (
        <TouchableOpacity onPress={onCartPress}>
          <Text style={styles.cart}>🛒 {cartCount}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2874F0',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cart: {
    color: '#fff',
    fontSize: 18,
  },
});

export default Header;
