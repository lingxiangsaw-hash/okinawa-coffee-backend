import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, Alert } from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const onSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}><Text style={styles.title}>Profile</Text></View>

      <View style={styles.headerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() || '?'}</Text>
        </View>
        <View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.phone}>{user?.phone}</Text>
        </View>
      </View>

      <Row label="Email" value={user?.email} />
      <Row label="Points balance" value={String(user?.points ?? 0)} />
      <Row label="Notifications" value="On" />
      <Pressable onPress={onSignOut} style={styles.signOutRow}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 20 },
  top: { marginBottom: 10 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginVertical: 20 },
  avatar: {
    width: 56, height: 56, borderRadius: 28, backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.bodyBold, fontSize: 22, color: colors.espresso },
  name: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.espresso },
  phone: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffeeLight, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.line },
  rowLabel: { fontFamily: fonts.bodySemi, fontSize: 13.5, color: colors.espresso },
  rowValue: { fontFamily: fonts.body, fontSize: 13.5, color: colors.coffeeLight },
  signOutRow: { paddingVertical: 16 },
  signOutText: { fontFamily: fonts.bodySemi, fontSize: 13.5, color: colors.clay },
});
