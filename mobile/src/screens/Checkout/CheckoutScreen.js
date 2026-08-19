import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable, TextInput, Alert, ActivityIndicator } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import PrimaryButton from '../../components/PrimaryButton';
import { useCart } from '../../context/CartContext';
import { fetchStores } from '../../api/stores';
import { placeOrder } from '../../api/orders';
import { formatMYR, DELIVERY_FEE, round2 } from '../../utils/pricing';

export default function CheckoutScreen({ navigation }) {
  const { lines, subtotal, clearCart } = useCart();
  const [stores, setStores] = useState([]);
  const [mode, setMode] = useState('PICKUP');
  const [storeId, setStoreId] = useState(null);
  const [address, setAddress] = useState('');
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetchStores().then(({ stores }) => {
      setStores(stores);
      setStoreId((prev) => prev || stores[0]?.id);
    });
  }, []);

  const deliveryFee = mode === 'DELIVERY' ? DELIVERY_FEE : 0;
  const total = round2(subtotal + deliveryFee);

  const onPlaceOrder = async () => {
    if (mode === 'PICKUP' && !storeId) {
      Alert.alert('Choose a store', 'Please select a pickup location.');
      return;
    }
    if (mode === 'DELIVERY' && !address.trim()) {
      Alert.alert('Add an address', 'Please enter your delivery address.');
      return;
    }

    setPlacing(true);
    try {
      const payload = {
        mode,
        storeId: mode === 'PICKUP' ? storeId : undefined,
        deliveryAddress: mode === 'DELIVERY' ? address.trim() : undefined,
        paymentMethod: mode === 'PICKUP' ? 'pay_at_counter' : 'pay_on_delivery',
        items: lines.map((l) => ({
          menuItemId: l.menuItemId,
          qty: l.qty,
          customization: l.customization,
        })),
      };
      const { order } = await placeOrder(payload);
      clearCart();
      navigation.replace('OrderTracking', { orderId: order.id });
    } catch (err) {
      Alert.alert('Could not place order', err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Checkout</Text>

        <View style={styles.toggleRow}>
          <Pressable style={[styles.toggle, mode === 'PICKUP' && styles.toggleActive]} onPress={() => setMode('PICKUP')}>
            <Text style={[styles.toggleText, mode === 'PICKUP' && styles.toggleTextActive]}>Pickup</Text>
          </Pressable>
          <Pressable style={[styles.toggle, mode === 'DELIVERY' && styles.toggleActive]} onPress={() => setMode('DELIVERY')}>
            <Text style={[styles.toggleText, mode === 'DELIVERY' && styles.toggleTextActive]}>Delivery</Text>
          </Pressable>
        </View>

        {mode === 'PICKUP' ? (
          <>
            <Text style={styles.optLabel}>Choose store</Text>
            {stores.length === 0 ? <ActivityIndicator color={colors.espresso} /> : null}
            {stores.map((s) => (
              <Pressable
                key={s.id}
                style={[styles.storeCard, storeId === s.id && styles.storeCardSel]}
                onPress={() => setStoreId(s.id)}
              >
                <Text style={styles.storeIc}>📍</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.storeName}>{s.name}</Text>
                  <Text style={styles.storeMeta}>{s.address} · {s.hours}</Text>
                </View>
              </Pressable>
            ))}
          </>
        ) : (
          <>
            <Text style={styles.optLabel}>Delivery address</Text>
            <TextInput
              style={styles.input}
              placeholder="Unit, street, city"
              placeholderTextColor={colors.coffeeLight}
              value={address}
              onChangeText={setAddress}
              multiline
            />
            <Text style={styles.hint}>Estimated delivery: 35–45 mins</Text>
          </>
        )}

        <Text style={[styles.optLabel, { marginTop: 18 }]}>Payment</Text>
        <View style={styles.payNote}>
          <Text style={styles.payNoteText}>
            {mode === 'PICKUP'
              ? "You'll pay at the counter when you collect your order."
              : "You'll pay cash to the rider on delivery."}
          </Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.row}><Text style={styles.rowLabel}>Subtotal</Text><Text style={styles.rowValue}>{formatMYR(subtotal)}</Text></View>
          {mode === 'DELIVERY' ? (
            <View style={styles.row}><Text style={styles.rowLabel}>Delivery fee</Text><Text style={styles.rowValue}>{formatMYR(deliveryFee)}</Text></View>
          ) : null}
          <View style={[styles.row, styles.rowTotal]}>
            <Text style={styles.rowTotalLabel}>Total</Text>
            <Text style={styles.rowTotalValue}>{formatMYR(total)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Place order" right={formatMYR(total)} onPress={onPlaceOrder} loading={placing} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  scroll: { padding: 20, paddingBottom: 20 },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.espresso, marginBottom: 16 },
  toggleRow: { flexDirection: 'row', gap: 8, backgroundColor: colors.creamAlt, padding: 4, borderRadius: 12, marginBottom: 18 },
  toggle: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 9 },
  toggleActive: { backgroundColor: colors.white },
  toggleText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.coffeeLight },
  toggleTextActive: { color: colors.espresso },
  optLabel: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso, marginBottom: 10 },
  storeCard: { flexDirection: 'row', gap: 10, alignItems: 'center', borderWidth: 1.5, borderColor: colors.line, borderRadius: radius.md, padding: 12, marginBottom: 10, backgroundColor: colors.white },
  storeCardSel: { borderColor: colors.espresso, backgroundColor: colors.creamAlt },
  storeIc: { fontSize: 18 },
  storeName: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso },
  storeMeta: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 2 },
  input: { borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, padding: 12, fontFamily: fonts.body, fontSize: 13.5, backgroundColor: colors.white, color: colors.espresso, minHeight: 60, textAlignVertical: 'top' },
  hint: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 8 },
  payNote: { backgroundColor: colors.creamAlt, borderRadius: 12, padding: 12 },
  payNoteText: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffee, lineHeight: 18 },
  summary: { marginTop: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  rowLabel: { fontFamily: fonts.body, fontSize: 13.5, color: colors.coffee },
  rowValue: { fontFamily: fonts.bodySemi, fontSize: 13.5, color: colors.espresso },
  rowTotal: { borderTopWidth: 1, borderTopColor: colors.line, marginTop: 6, paddingTop: 12 },
  rowTotalLabel: { fontFamily: fonts.bodyBold, fontSize: 15.5, color: colors.espresso },
  rowTotalValue: { fontFamily: fonts.bodyBold, fontSize: 15.5, color: colors.espresso },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.cream },
});
