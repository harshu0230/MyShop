
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const LoginScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to MyShop</Text>
      <Text style={styles.subtitle}>Please login to continue</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('MainTabs')}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2874F0',
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 15,
    color: '#555',
  },
  button: {
    backgroundColor: '#2874F0',
    padding: 14,
    width: '80%',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
