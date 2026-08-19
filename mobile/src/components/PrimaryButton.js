import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { colors, radius } from '../theme/colors';
import { fonts } from '../theme/fonts';

export default function PrimaryButton({ label, onPress, right, disabled, loading, variant = 'primary' }) {
  const isGhost = variant === 'ghost';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        isGhost ? styles.ghost : styles.primary,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isGhost ? colors.espresso : colors.cream} />
      ) : (
        <View style={styles.row}>
          <Text style={[styles.label, isGhost && styles.labelGhost]}>{label}</Text>
          {right ? <Text style={[styles.label, isGhost && styles.labelGhost]}>{right}</Text> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingVertical: 15,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.espresso },
  ghost: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.line },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.85 },
  row: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  label: { color: colors.cream, fontFamily: fonts.bodyBold, fontSize: 14.5 },
  labelGhost: { color: colors.espresso },
});
