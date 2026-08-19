import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { formatMYR } from '../utils/pricing';

export default function MenuItemCard({ item, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.icWrap}>
        <Text style={styles.icon}>{item.imageEmoji}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          {item.isSignature ? (
            <View style={styles.badge}><Text style={styles.badgeText}>Signature</Text></View>
          ) : null}
        </View>
        <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.price}>{formatMYR(item.price)}</Text>
      </View>
      <View style={styles.addBtn}>
        <Text style={styles.addBtnText}>+</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  pressed: { opacity: 0.8 },
  icWrap: {
    width: 58, height: 58, borderRadius: 12, backgroundColor: colors.creamAlt,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  icon: { fontSize: 26 },
  body: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  name: { fontFamily: fonts.bodyBold, fontSize: 14.5, color: colors.espresso },
  badge: { backgroundColor: colors.sageLight, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  badgeText: { fontFamily: fonts.bodyBold, fontSize: 9.5, color: colors.sage, textTransform: 'uppercase', letterSpacing: 0.5 },
  desc: { fontFamily: fonts.body, fontSize: 12, color: colors.coffeeLight, marginTop: 2 },
  price: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.coffee, marginTop: 6 },
  addBtn: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: colors.espresso,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  addBtnText: { color: colors.cream, fontSize: 18, fontFamily: fonts.bodyBold, marginTop: -2 },
});
