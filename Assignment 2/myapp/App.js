import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  const [users, setUsers] = useState([]);          
  const [showSignUp, setShowSignUp] = useState(true); // TRUE ka matlab pehle SignUp khulega

  const handleRegister = (newUser) => {
    setUsers([...users, newUser]);
    setShowSignUp(false); // SignUp ke baad Login par jayega
  };

  return (
    <SafeAreaView style={styles.container}>
      {showSignUp ? (
        <SignUpScreen
          onRegister={handleRegister}
          goToLogin={() => setShowSignUp(false)}
        />
      ) : (
        <LoginScreen
          users={users}
          goToSignUp={() => setShowSignUp(true)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});
