import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable, ActivityIndicator, Alert, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import { fetchMyLoyalty, fetchRewards, redeemReward } from '../../api/loyalty';
import StampCard from '../../components/StampCard';

export default function RewardsScreen() {
  const [loyalty, setLoyalty] = useState(null);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [redeemingId, setRedeemingId] = useState(null);

  const load = useCallback(async () => {
    try {
      const [loyaltyRes, rewardsRes] = await Promise.all([fetchMyLoyalty(), fetchRewards()]);
      setLoyalty(loyaltyRes);
      setRewards(rewardsRes.rewards);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = () => { setRefreshing(true); load(); };

  const onRedeem = async (reward) => {
    setRedeemingId(reward.id);
    try {
      await redeemReward(reward.id);
      Alert.alert('Redeemed!', `${reward.name} has been applied to your account.`);
      load();
    } catch (err) {
      Alert.alert('Could not redeem', err.message);
    } finally {
      setRedeemingId(null);
    }
  };

  if (loading || !loyalty) {
    return (
      <SafeAreaView style={styles.loadingWrap}>
        <ActivityIndicator color={colors.espresso} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.espresso} />}
      >
        <Text style={styles.eyebrow}>Okinawa Coffee rewards</Text>
        <Text style={styles.title}>Rewards</Text>

        <View style={{ marginTop: 16 }}>
          <StampCard stamps={loyalty.stamps} points={loyalty.points} />
        </View>

        <Text style={styles.h2}>Redeem</Text>
        {rewards.map((r) => {
          const have = r.costType === 'STAMP' ? loyalty.stamps : loyalty.points;
          const canRedeem = have >= r.costValue;
          return (
            <View key={r.id} style={styles.rewardCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rewardName}>{r.name}</Text>
                <Text style={styles.rewardCost}>
                  {r.costType === 'STAMP' ? `${r.costValue} stamps` : `${r.costValue} points`}
                </Text>
              </View>
              <Pressable
                disabled={!canRedeem || redeemingId === r.id}
                onPress={() => onRedeem(r)}
                style={[styles.redeemBtn, !canRedeem && styles.redeemBtnDisabled]}
              >
                {redeemingId === r.id ? (
                  <ActivityIndicator size="small" color={colors.espresso} />
                ) : (
                  <Text style={[styles.redeemBtnText, !canRedeem && styles.redeemBtnTextDisabled]}>
                    {canRedeem ? 'Redeem' : 'Locked'}
                  </Text>
                )}
              </Pressable>
            </View>
          );
        })}
        <Text style={styles.footnote}>
          Earn 1 point for every RM1 spent, and 1 stamp per drink ordered.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  loadingWrap: { flex: 1, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 20, paddingBottom: 40 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: colors.coffeeLight },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.espresso, marginTop: 2 },
  h2: { fontFamily: fonts.displaySemi, fontSize: 18, color: colors.espresso, marginTop: 24, marginBottom: 12 },
  rewardCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.line, borderRadius: radius.md,
    padding: 14, marginBottom: 10,
  },
  rewardName: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso },
  rewardCost: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 2 },
  redeemBtn: { backgroundColor: colors.gold, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, minWidth: 74, alignItems: 'center' },
  redeemBtnDisabled: { backgroundColor: colors.creamAlt },
  redeemBtnText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.espresso },
  redeemBtnTextDisabled: { color: colors.coffeeLight },
  footnote: { fontFamily: fonts.body, fontSize: 11.5, color: colors.coffeeLight, marginTop: 8 },
});
