
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type ProductCardProps = {
  name: string;
  price: number;
  image?: string;
  onAddToCart: () => void;
};

const ProductCard = ({
  name,
  price,
  image,
  onAddToCart,
}: ProductCardProps) => {
  const validName = name?.trim() || 'Product Name';
  const validImage = image?.trim();
  const validPrice =
    Number.isFinite(price) && price >= 0 ? price : 0;

  return (
    <View style={styles.card}>
      {validImage ? (
        <Image
          source={{uri: validImage}}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>No Image Available</Text>
        </View>
      )}

      <Text style={styles.name} numberOfLines={2}>
        {validName}
      </Text>

      <Text style={styles.price}>₹{validPrice}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onAddToCart}
        activeOpacity={0.7}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 130,
    borderRadius: 8,
  },
  placeholder: {
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#222',
  },
  price: {
    color: '#2874F0',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#2874F0',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default ProductCard;
