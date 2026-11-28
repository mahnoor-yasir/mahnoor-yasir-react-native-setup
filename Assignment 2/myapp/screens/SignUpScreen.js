import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function SignUpScreen({ onRegister, goToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    // Basic validation
    if (!fullName || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Pass the new user object up to App.js
    onRegister({ fullName, email, password });

    // Clear fields
    setFullName('');
    setEmail('');
    setPassword('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue</Text>

      <CustomInput
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
      />
      <CustomInput
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <CustomInput
        label="Set Password"
        placeholder="********"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <CustomButton title="Register" onPress={handleRegister} />

      <TouchableOpacity onPress={goToLogin} style={styles.linkContainer}>
        <Text style={styles.linkText}>
          Already have an account? <Text style={styles.link}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#888', marginBottom: 30 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { fontSize: 13, color: '#666' },
  link: { color: '#1a56db', fontWeight: '600' },
});
