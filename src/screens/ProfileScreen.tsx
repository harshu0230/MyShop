
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Header from '../components/Header';

const ProfileScreen = ({navigation}: any) => {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Logout',
          onPress: () => navigation.getParent()?.replace('Login'),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <Header title="My Profile" />

      <Text style={styles.heading}>Welcome User!</Text>
      <Text style={styles.info}>Name: Harshada</Text>
      <Text style={styles.info}>Email: user@gmail.com</Text>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  info: {
    fontSize: 16,
    marginVertical: 8,
  },
  logoutButton: {
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
