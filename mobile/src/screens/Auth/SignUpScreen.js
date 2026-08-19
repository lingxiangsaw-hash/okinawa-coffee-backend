import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import PrimaryButton from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';

export default function SignUpScreen({ navigation }) {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      Alert.alert('Missing info', 'Please fill in every field.');
      return;
    }
    setLoading(true);
    try {
      await signup({ name: name.trim(), email: email.trim(), phone: phone.trim(), password });
      // On success, RootNavigator automatically swaps to the main app because
      // `user` becomes non-null in AuthContext.
    } catch (err) {
      Alert.alert('Could not create account', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Tell us about you</Text>
          <Text style={styles.sub}>Just for your order &amp; rewards profile.</Text>

          <Field label="Full name" value={name} onChangeText={setName} placeholder="e.g. Aisyah Rahman" />
          <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
          <Field label="Phone number" value={phone} onChangeText={setPhone} placeholder="e.g. 012-345 6789" keyboardType="phone-pad" />
          <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry />

          <View style={{ height: 8 }} />
          <PrimaryButton label="Create account" onPress={onSubmit} right="→" loading={loading} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Back to login" variant="ghost" onPress={() => navigation.navigate('Login')} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, ...props }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor={colors.coffeeLight} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  scroll: { padding: 24, paddingTop: 50 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso },
  sub: { fontFamily: fonts.body, fontSize: 13.5, color: colors.coffeeLight, marginTop: 4, marginBottom: 22 },
  field: { marginBottom: 14 },
  fieldLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.coffeeLight, marginBottom: 6 },
  input: {
    borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    fontFamily: fonts.body, fontSize: 14, backgroundColor: colors.white, color: colors.espresso,
  },
});
