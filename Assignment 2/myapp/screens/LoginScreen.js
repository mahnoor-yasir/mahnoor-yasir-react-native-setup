import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function LoginScreen({ users, goToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>🔒 Logoipsum</Text>
      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <CustomInput
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <CustomInput
        label="Password"
        placeholder="********"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <CustomButton title="Log In" onPress={handleLogin} />

      <TouchableOpacity onPress={goToSignUp} style={styles.linkContainer}>
        <Text style={styles.linkText}>
          Don't have an account? <Text style={styles.link}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexGrow: 1 },
  logo: { fontSize: 16, fontWeight: 'bold', marginBottom: 40, color: '#1a56db' },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#888', marginBottom: 30 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { fontSize: 13, color: '#666' },
  link: { color: '#1a56db', fontWeight: '600' },
});
