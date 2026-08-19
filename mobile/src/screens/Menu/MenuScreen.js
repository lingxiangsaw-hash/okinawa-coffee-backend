import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator, SafeAreaView, FlatList } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { fetchMenu } from '../../api/menu';
import MenuItemCard from '../../components/MenuItemCard';

export default function MenuScreen({ navigation, route }) {
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState(route.params?.categoryName || null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const { categories } = await fetchMenu();
    setCategories(categories);
    setActiveCat((prev) => prev || categories[0]?.name);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  // If Home navigated here with a specific category, jump to it.
  useEffect(() => {
    if (route.params?.categoryName) setActiveCat(route.params.categoryName);
  }, [route.params?.categoryName]);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} />
      </SafeAreaView>
    );
  }

  const current = categories.find((c) => c.name === activeCat) || categories[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.eyebrow}>Order ahead</Text>
        <Text style={styles.title}>Menu</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {categories.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => setActiveCat(cat.name)}
            style={[styles.catChip, activeCat === cat.name && styles.catChipActive]}
          >
            <Text style={[styles.catChipText, activeCat === cat.name && styles.catChipTextActive]}>{cat.name}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={current?.items || []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MenuItemCard item={item} onPress={() => navigation.navigate('ItemDetail', { item })} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  top: { paddingHorizontal: 20, paddingTop: 8 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: colors.coffeeLight },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso, marginTop: 2, marginBottom: 12 },
  catRow: { flexGrow: 0, marginBottom: 14 },
  catChip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
  catChipActive: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  catChipText: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.coffee },
  catChipTextActive: { color: colors.cream },
  list: { paddingHorizontal: 20, paddingBottom: 30 },
});
