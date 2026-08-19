import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useCart } from '../context/CartContext';
import { formatMYR } from '../utils/pricing';

export default function CartFab({ navigation }) {
  const { count, subtotal } = useCart();
  if (count === 0) return null;

  return (
    <Pressable style={styles.fab} onPress={() => navigation.navigate('Cart')}>
      <View style={styles.left}>
        <View style={styles.countBadge}><Text style={styles.countText}>{count}</Text></View>
        <Text style={styles.label}>View cart</Text>
      </View>
      <Text style={styles.total}>{formatMYR(subtotal)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 86, // sits just above the tab bar; adjust if you customize tab bar height
    backgroundColor: colors.espresso,
    borderRadius: radius.md,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  countBadge: { backgroundColor: colors.gold, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  countText: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.espresso },
  label: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.cream },
  total: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.cream },
});
