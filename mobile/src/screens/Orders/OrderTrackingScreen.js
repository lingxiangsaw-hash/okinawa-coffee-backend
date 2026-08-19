import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { fetchOrder } from '../../api/orders';
import OrderStatusTimeline from '../../components/OrderStatusTimeline';
import { formatMYR } from '../../utils/pricing';

const STATUS_MESSAGES = {
  PLACED: "We've received your order and sent it to the store.",
  PREPARING: 'Your order is being prepared by our baristas.',
  READY: "It's ready — come grab it at the counter!",
  READY_DELIVERY: 'Your rider is on the way.',
  COMPLETED: 'Order completed. Enjoy!',
};

export default function OrderTrackingScreen({ route }) {
  const { orderId } = route.params;
  const [order, setOrder] = useState(null);
  const pollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { order } = await fetchOrder(orderId);
        if (!cancelled) setOrder(order);
      } catch (e) {
        // ignore transient errors during polling
      }
    }

    load();
    // Poll every 4s while the order is active, so the timeline updates as the
    // backend's demo kitchen-simulation timer advances the status server-side.
    pollRef.current = setInterval(load, 4000);

    return () => {
      cancelled = true;
      clearInterval(pollRef.current);
    };
  }, [orderId]);

  useEffect(() => {
    if (order && (order.status === 'COMPLETED' || order.status === 'CANCELLED')) {
      clearInterval(pollRef.current);
    }
  }, [order?.status]);

  if (!order) {
    return (
      <SafeAreaView style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} />
      </SafeAreaView>
    );
  }

  const message = order.status === 'READY' && order.mode === 'DELIVERY'
    ? STATUS_MESSAGES.READY_DELIVERY
    : STATUS_MESSAGES[order.status];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>{order.mode === 'PICKUP' ? 'Order pickup' : 'Order delivery'}</Text>
        <Text style={styles.sub}>
          {order.mode === 'PICKUP' ? order.store?.name : order.deliveryAddress}
        </Text>

        <OrderStatusTimeline status={order.status} />

        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{message}</Text>
        </View>

        <View style={styles.summary}>
          {order.items.map((line) => (
            <View key={line.id} style={styles.row}>
              <Text style={styles.rowLabel}>{line.qty}× {line.nameSnapshot}</Text>
              <Text style={styles.rowValue}>{formatMYR(line.lineTotal)}</Text>
            </View>
          ))}
          <View style={[styles.row, styles.rowTotal]}>
            <Text style={styles.rowTotalLabel}>Total</Text>
            <Text style={styles.rowTotalValue}>{formatMYR(order.total)}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 20 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.espresso },
  sub: { fontFamily: fonts.body, fontSize: 13, color: colors.coffeeLight, marginTop: 4 },
  messageBox: { backgroundColor: colors.creamAlt, borderRadius: radius.md, padding: 14, marginTop: 20 },
  messageText: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffee, lineHeight: 18 },
  summary: { marginTop: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  rowLabel: { fontFamily: fonts.body, fontSize: 13.5, color: colors.coffee, flex: 1, marginRight: 10 },
  rowValue: { fontFamily: fonts.bodySemi, fontSize: 13.5, color: colors.espresso },
  rowTotal: { borderTopWidth: 1, borderTopColor: colors.line, marginTop: 6, paddingTop: 12 },
  rowTotalLabel: { fontFamily: fonts.bodyBold, fontSize: 15.5, color: colors.espresso },
  rowTotalValue: { fontFamily: fonts.bodyBold, fontSize: 15.5, color: colors.espresso },
});
