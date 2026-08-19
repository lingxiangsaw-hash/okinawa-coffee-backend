import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import PrimaryButton from '../../components/PrimaryButton';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>Okinawa Coffee</Text>
          <Text style={styles.title}>Crafted with care,{'\n'}sipped with joy.</Text>
          <Text style={styles.desc}>
            Order ahead, skip the queue, and earn a free drink every 8 cups.
          </Text>
          <View style={{ height: 24 }} />
          <PrimaryButton label="Create account" onPress={() => navigation.navigate('SignUp')} right="→" />
          <View style={{ height: 12 }} />
          <PrimaryButton label="I already have an account" variant="ghost" onPress={() => navigation.navigate('Login')} />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.espresso, justifyContent: 'flex-end' },
  safe: { width: '100%' },
  content: { padding: 26, paddingBottom: 36 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: colors.gold },
  title: { fontFamily: fonts.display, fontSize: 34, color: colors.cream, marginTop: 10, lineHeight: 40 },
  desc: { fontFamily: fonts.body, fontSize: 13.5, color: 'rgba(244,235,218,0.75)', marginTop: 12, maxWidth: 280 },
});
