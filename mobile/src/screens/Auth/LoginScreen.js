import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import PrimaryButton from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing info', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
    } catch (err) {
      Alert.alert('Could not log in', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.sub}>Log in to order and track your rewards.</Text>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.coffeeLight}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              placeholderTextColor={colors.coffeeLight}
              secureTextEntry
            />
          </View>

          <View style={{ height: 8 }} />
          <PrimaryButton label="Log in" onPress={onSubmit} right="→" loading={loading} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Create an account instead" variant="ghost" onPress={() => navigation.navigate('SignUp')} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  scroll: { padding: 24, paddingTop: 60 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso },
  sub: { fontFamily: fonts.body, fontSize: 13.5, color: colors.coffeeLight, marginTop: 4, marginBottom: 22 },
  field: { marginBottom: 14 },
  fieldLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.coffeeLight, marginBottom: 6 },
  input: {
    borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    fontFamily: fonts.body, fontSize: 14, backgroundColor: colors.white, color: colors.espresso,
  },
});
