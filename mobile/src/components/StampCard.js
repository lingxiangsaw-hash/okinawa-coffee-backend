import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/colors';
import { fonts } from '../theme/fonts';

export default function StampCard({ stamps, points, total = 8 }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.eyebrow}>Stamp card</Text>
          <Text style={styles.title}>{stamps}/{total} drinks</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.eyebrowRight}>Points balance</Text>
          <Text style={styles.pointsValue}>{points}</Text>
        </View>
      </View>
      <View style={styles.grid}>
        {Array.from({ length: total }).map((_, i) => (
          <View key={i} style={[styles.stamp, i < stamps && styles.stampFilled]}>
            {i < stamps ? <Text style={styles.stampIcon}>☕</Text> : null}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.espresso, borderRadius: radius.lg, padding: 18 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: colors.gold },
  eyebrowRight: { fontFamily: fonts.body, fontSize: 11, color: 'rgba(244,235,218,0.7)' },
  title: { fontFamily: fonts.display, fontSize: 19, color: colors.cream, marginTop: 4 },
  pointsValue: { fontFamily: fonts.bodyBold, fontSize: 19, color: colors.cream },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16, gap: 10 },
  stamp: {
    width: '10%', aspectRatio: 1, borderRadius: 999, borderWidth: 2,
    borderColor: 'rgba(244,235,218,0.35)', borderStyle: 'dashed',
    alignItems: 'center', justifyContent: 'center', minWidth: 30, minHeight: 30,
  },
  stampFilled: { backgroundColor: colors.gold, borderColor: colors.gold, borderStyle: 'solid' },
  stampIcon: { fontSize: 13 },
});
