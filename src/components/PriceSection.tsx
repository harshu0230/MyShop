
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type PriceSectionProps = {
  price?: number;
  oldPrice?: number;
};

const PriceSection = ({price = 0, oldPrice}: PriceSectionProps) => {
  const validPrice =
    Number.isFinite(price) && price >= 0 ? price : 0;

  const validOldPrice =
    oldPrice !== undefined &&
    Number.isFinite(oldPrice) &&
    oldPrice > validPrice
      ? oldPrice
      : undefined;

  const discount = validOldPrice
    ? Math.round(
        ((validOldPrice - validPrice) / validOldPrice) * 100,
      )
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.price}>₹{validPrice}</Text>

      {validOldPrice !== undefined && (
        <>
          <Text style={styles.oldPrice}>₹{validOldPrice}</Text>
          <Text style={styles.discount}>{discount}% OFF</Text>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
  },
  oldPrice: {
    fontSize: 14,
    color: 'gray',
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: 13,
    color: 'red',
    fontWeight: 'bold',
  },
});

export default PriceSection;
