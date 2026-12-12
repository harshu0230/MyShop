
import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

const SearchBar = ({value, onChangeText}: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search products..."
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChangeText}
        maxLength={50}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search products"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#222',
  },
});

export default SearchBar;
