import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Pressable, ActivityIndicator, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { fetchOrders } from '../../api/orders';
import { formatMYR } from '../../utils/pricing';

const STATUS_LABELS = { PLACED: 'Placed', PREPARING: 'Preparing', READY: 'Ready', COMPLETED: 'Completed', CANCELLED: 'Cancelled' };

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { orders } = await fetchOrders();
      setOrders(orders);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload every time this tab is focused, so a just-placed order (or one that
  // advanced status while the user was elsewhere) shows up fresh.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onRefresh = () => { setRefreshing(true); load(); };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} />
      </SafeAreaView>
    );
  }

  if (!orders.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.top}><Text style={styles.title}>Orders</Text></View>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🧾</Text>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptyDesc}>Your order history and receipts will show up here.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}><Text style={styles.title}>Orders</Text></View>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.espresso} />}
        renderItem={({ item: order }) => {
          const isActive = order.status !== 'COMPLETED' && order.status !== 'CANCELLED';
          const names = order.items.map((i) => i.nameSnapshot).join(', ');
          return (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate('OrderTracking', { orderId: order.id })}
            >
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardName} numberOfLines={1}>{names}</Text>
                  <Text style={styles.cardMeta}>
                    {new Date(order.createdAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    {' · '}{order.mode === 'PICKUP' ? 'Pickup' : 'Delivery'}
                  </Text>
                </View>
                <View style={[styles.statusPill, isActive && styles.statusPillActive]}>
                  <Text style={[styles.statusText, isActive && styles.statusTextActive]}>{STATUS_LABELS[order.status]}</Text>
                </View>
              </View>
              <View style={styles.cardBottom}>
                <Text style={styles.total}>{formatMYR(order.total)}</Text>
                <Text style={styles.link}>{isActive ? 'Tap to track →' : 'View receipt →'}</Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  top: { paddingHorizontal: 20, paddingTop: 8 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso, marginBottom: 12 },
  list: { paddingHorizontal: 20, paddingBottom: 30 },
  card: { borderWidth: 1.5, borderColor: colors.line, borderRadius: radius.md, padding: 14, marginBottom: 12, backgroundColor: colors.white },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  cardName: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso },
  cardMeta: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 3 },
  statusPill: { backgroundColor: colors.creamAlt, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 },
  statusPillActive: { backgroundColor: colors.sageLight },
  statusText: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.coffeeLight, textTransform: 'uppercase', letterSpacing: 0.4 },
  statusTextActive: { color: colors.sage },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  total: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.espresso },
  link: { fontFamily: fonts.bodyBold, fontSize: 11.5, color: colors.coffeeLight },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon: { fontSize: 40, marginBottom: 10 },
  emptyTitle: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.espresso, marginBottom: 4 },
  emptyDesc: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffeeLight, textAlign: 'center' },
});
