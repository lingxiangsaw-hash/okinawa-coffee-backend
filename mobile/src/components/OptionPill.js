import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/colors';
import { fonts } from '../theme/fonts';

export default function OptionPill({ label, suffix, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.pill, selected && styles.selected, pressed && styles.pressed]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>
        {label}
        {suffix ? <Text style={styles.suffix}> {suffix}</Text> : null}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
    marginRight: 8,
    marginBottom: 8,
  },
  selected: { backgroundColor: colors.espresso, borderColor: colors.espresso },
  pressed: { opacity: 0.8 },
  text: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.coffee },
  textSelected: { color: colors.cream },
  suffix: { fontFamily: fonts.body, fontSize: 11, opacity: 0.7 },
});
