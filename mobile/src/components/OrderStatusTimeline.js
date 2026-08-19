import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';

const STAGES = ['PLACED', 'PREPARING', 'READY', 'COMPLETED'];
const LABELS = { PLACED: 'Placed', PREPARING: 'Preparing', READY: 'Ready', COMPLETED: 'Completed' };

export default function OrderStatusTimeline({ status }) {
  const currentIndex = STAGES.indexOf(status);

  return (
    <View style={styles.row}>
      <View style={styles.line} />
      {STAGES.map((stage, i) => {
        const done = i < currentIndex;
        const now = i === currentIndex;
        return (
          <View key={stage} style={styles.step}>
            <View style={[styles.dot, done && styles.dotDone, now && styles.dotNow]}>
              <Text style={[styles.dotText, (done || now) && styles.dotTextActive]}>
                {done ? '✓' : i + 1}
              </Text>
            </View>
            <Text style={styles.label}>{LABELS[stage]}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18, position: 'relative' },
  line: { position: 'absolute', top: 15, left: 16, right: 16, height: 2, backgroundColor: colors.line },
  step: { alignItems: 'center', gap: 6, flex: 1 },
  dot: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: colors.white,
    borderWidth: 2, borderColor: colors.line, alignItems: 'center', justifyContent: 'center',
  },
  dotDone: { backgroundColor: colors.sage, borderColor: colors.sage },
  dotNow: { backgroundColor: colors.gold, borderColor: colors.gold },
  dotText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.coffeeLight },
  dotTextActive: { color: colors.white },
  label: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.coffeeLight, textAlign: 'center' },
});
