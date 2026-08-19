import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Pressable } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import PrimaryButton from '../../components/PrimaryButton';
import { useCart } from '../../context/CartContext';
import { formatMYR } from '../../utils/pricing';

function describeCustomization(c) {
  const parts = [];
  if (c.size) parts.push(c.size);
  if (c.milk) parts.push(c.milk);
  if (c.sugar) parts.push(`${c.sugar} sugar`);
  if (c.ice) parts.push(c.ice);
  let line = parts.join(' · ');
  if (c.addons?.length) line += `\n+ ${c.addons.join(', ')}`;
  if (c.note) line += `\nNote: ${c.note}`;
  return line;
}

export default function CartScreen({ navigation }) {
  const { lines, removeLine, subtotal } = useCart();

  if (!lines.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛍️</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyDesc}>Add something delicious from the menu.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.title}>Your cart</Text>
      </View>
      <FlatList
        data={lines}
        keyExtractor={(l) => l.uid}
        contentContainerStyle={styles.list}
        renderItem={({ item: line }) => (
          <View style={styles.line}>
            <View style={{ flex: 1 }}>
              <Text style={styles.lineName}>{line.qty}× {line.name}</Text>
              {describeCustomization(line.customization) ? (
                <Text style={styles.lineMeta}>{describeCustomization(line.customization)}</Text>
              ) : null}
              <Text style={styles.linePrice}>{formatMYR(line.lineTotal)}</Text>
            </View>
            <Pressable onPress={() => removeLine(line.uid)}>
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Subtotal</Text>
          <Text style={styles.rowValue}>{formatMYR(subtotal)}</Text>
        </View>
        <PrimaryButton label="Go to checkout" right={formatMYR(subtotal)} onPress={() => navigation.navigate('Checkout')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  top: { paddingHorizontal: 20, paddingTop: 8 },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.espresso, marginBottom: 8 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  line: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 10 },
  lineName: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso },
  lineMeta: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 3, lineHeight: 17 },
  linePrice: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.coffee, marginTop: 6 },
  removeText: { fontFamily: fonts.bodySemi, fontSize: 12, color: colors.coffeeLight, textDecorationLine: 'underline' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.cream },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  rowLabel: { fontFamily: fonts.body, fontSize: 14, color: colors.coffee },
  rowValue: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.espresso },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon: { fontSize: 40, marginBottom: 10 },
  emptyTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.espresso, marginBottom: 4 },
  emptyDesc: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffeeLight, textAlign: 'center' },
});
