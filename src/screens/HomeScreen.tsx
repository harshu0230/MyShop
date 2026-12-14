
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>MyShop</Text>
        <Text style={styles.welcome}>Welcome to MyShop!</Text>
        <Text style={styles.subtitle}>
          Find your favourite products here.
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search products..."
        placeholderTextColor="#888"
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categories}>
          <Text style={styles.category}>Electronics</Text>
          <Text style={styles.category}>Fashion</Text>
          <Text style={styles.category}>Accessories</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Products</Text>
        <Text style={styles.description}>
          Explore our latest collection of products.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Products')}>
        <Text style={styles.buttonText}>Explore Products</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#2874F0',
    padding: 25,
    paddingTop: 35,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },
  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: 'white',
    marginTop: 8,
  },
  search: {
    backgroundColor: 'white',
    margin: 18,
    padding: 14,
    borderRadius: 10,
    fontSize: 15,
    elevation: 2,
  },
  section: {
    marginHorizontal: 18,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 15,
  },
  category: {
    backgroundColor: 'white',
    color: '#2874F0',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    fontWeight: '600',
  },
  description: {
    color: '#666',
    fontSize: 14,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#2874F0',
    margin: 18,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
