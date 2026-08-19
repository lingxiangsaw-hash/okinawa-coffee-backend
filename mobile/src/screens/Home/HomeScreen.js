import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { fetchSignatureItems, fetchMenu } from '../../api/menu';
import { fetchOrders } from '../../api/orders';
import { useAuth } from '../../context/AuthContext';
import MenuItemCard from '../../components/MenuItemCard';
import PrimaryButton from '../../components/PrimaryButton';
import { formatMYR } from '../../utils/pricing';

const CATEGORY_ICONS = {
  'Signature Coffee Series': '☕',
  'Coffee Series': '☕',
  'Non-Coffee Series': '🍵',
  'Sourdough Sandwiches': '🥪',
  Pasta: '🍝',
  'Soup + Sourdough Bread': '🍲',
  'Kids Meal': '🧒',
};

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [signature, setSignature] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentOrder, setRecentOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [sigRes, menuRes, ordersRes] = await Promise.all([
        fetchSignatureItems(),
        fetchMenu(),
        fetchOrders().catch(() => ({ orders: [] })), // fine if it fails pre-login edge cases
      ]);
      setSignature(sigRes.items);
      setCategories(menuRes.categories);
      setRecentOrder(ordersRes.orders?.[0] || null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const onRefresh = () => { setRefreshing(true); load(); };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.espresso} />}
      >
        <View style={styles.top}>
          <Text style={styles.eyebrow}>Good day</Text>
          <Text style={styles.title}>Hi, {user?.name?.split(' ')[0] || 'there'}</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>Crafted with care, sipped with joy</Text>
          <Text style={styles.heroTitle}>Okinawa Seasalt{'\n'}Coffee Cloud</Text>
          <Text style={styles.heroDesc}>Our house signature — espresso topped with a seasalt milk cloud.</Text>
          <Pressable
            style={styles.heroBtn}
            onPress={() => navigation.navigate('Menu', { categoryName: 'Signature Coffee Series' })}
          >
            <Text style={styles.heroBtnText}>Order now →</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}>
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              style={styles.quickChip}
              onPress={() => navigation.navigate('Menu', { categoryName: cat.name })}
            >
              <View style={styles.quickIcWrap}>
                <Text style={styles.quickIc}>{CATEGORY_ICONS[cat.name] || '🍽️'}</Text>
              </View>
              <Text style={styles.quickLabel} numberOfLines={2}>{cat.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.h2}>Signature drinks</Text>
          {signature.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('ItemDetail', { item })}
            />
          ))}
        </View>

        {recentOrder ? (
          <View style={styles.section}>
            <Text style={styles.h2}>Your last order</Text>
            <View style={styles.reorderCard}>
              <Text style={styles.reorderName} numberOfLines={1}>
                {recentOrder.items.map((i) => i.nameSnapshot).join(', ')}
              </Text>
              <Text style={styles.reorderMeta}>{recentOrder.items.length} item(s) · {formatMYR(recentOrder.total)}</Text>
              <View style={{ height: 10 }} />
              <PrimaryButton
                label="View order"
                variant="ghost"
                onPress={() => navigation.navigate('OrderTracking', { orderId: recentOrder.id })}
              />
            </View>
          </View>
        ) : null}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  top: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: colors.coffeeLight },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso, marginTop: 2 },
  hero: {
    margin: 20, borderRadius: radius.lg, backgroundColor: colors.espresso, padding: 22,
  },
  heroEyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: colors.gold },
  heroTitle: { fontFamily: fonts.display, fontSize: 24, color: colors.cream, marginTop: 8, lineHeight: 29 },
  heroDesc: { fontFamily: fonts.body, fontSize: 13, color: 'rgba(244,235,218,0.8)', marginTop: 8, maxWidth: 250 },
  heroBtn: { marginTop: 16, backgroundColor: colors.gold, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 16, alignSelf: 'flex-start' },
  heroBtnText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.espresso },
  quickRow: { marginTop: 4, marginBottom: 8 },
  quickChip: { width: 76, alignItems: 'center' },
  quickIcWrap: { width: 56, height: 56, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  quickIc: { fontSize: 24 },
  quickLabel: { fontFamily: fonts.bodySemi, fontSize: 10.5, color: colors.coffee, textAlign: 'center', marginTop: 6 },
  section: { paddingHorizontal: 20, paddingTop: 18 },
  h2: { fontFamily: fonts.displaySemi, fontSize: 18, color: colors.espresso, marginBottom: 12 },
  reorderCard: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, padding: 14 },
  reorderName: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso },
  reorderMeta: { fontFamily: fonts.body, fontSize: 12, color: colors.coffeeLight, marginTop: 4 },
});
