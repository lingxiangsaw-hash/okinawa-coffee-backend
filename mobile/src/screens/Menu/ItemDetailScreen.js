import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable, TextInput } from 'react-native';
import { colors, radius } from '../../theme/colors';
import { fonts } from '../../theme/fonts';
import OptionPill from '../../components/OptionPill';
import QuantityStepper from '../../components/QuantityStepper';
import PrimaryButton from '../../components/PrimaryButton';
import { useCart } from '../../context/CartContext';
import { calculateUnitPrice, formatMYR, ADDON_PRICES } from '../../utils/pricing';

const MILKS = ['Full Cream', 'Oat', 'Fresh Low-Fat', 'Skim'];
const SUGARS = ['0%', '25%', '50%', '75%', '100%'];
const ICES = ['No Ice', 'Less Ice', 'Normal Ice', 'Extra Ice'];

export default function ItemDetailScreen({ route, navigation }) {
  const { item } = route.params;
  const { addLine } = useCart();

  const [size, setSize] = useState('Regular');
  const [milk, setMilk] = useState('Full Cream');
  const [sugar, setSugar] = useState('100%');
  const [ice, setIce] = useState('Normal Ice');
  const [addons, setAddons] = useState([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);

  const customization = { size, milk, sugar, ice: item.isColdOption ? ice : undefined, addons, note };
  const unitPrice = useMemo(() => calculateUnitPrice(item, customization), [item, size, milk, addons]);
  const total = unitPrice * qty;

  const toggleAddon = (name) => {
    setAddons((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const onAdd = () => {
    addLine(item, customization, qty);
    navigation.goBack();
  };

  if (!item.customizable) {
    // Simple food items (sandwiches, pasta, etc.) skip customization entirely —
    // pass an empty customization object so the cart doesn't show meaningless
    // "Regular · Full Cream · 100% sugar" text under a croissant.
    const onAddSimple = () => {
      addLine(item, {}, qty);
      navigation.goBack();
    };
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <CloseButton onPress={() => navigation.goBack()} />
          <Header item={item} />
          <Text style={styles.desc}>{item.description}</Text>
          <View style={styles.qtyRow}>
            <Text style={styles.optLabel}>Quantity</Text>
            <QuantityStepper value={qty} onChange={setQty} />
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <PrimaryButton label="Add to cart" right={formatMYR(item.price * qty)} onPress={onAddSimple} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <CloseButton onPress={() => navigation.goBack()} />
        <Header item={item} />

        <OptionGroup label="Size">
          <OptionPill label="Regular" selected={size === 'Regular'} onPress={() => setSize('Regular')} />
          <OptionPill label="Large" suffix="+RM1" selected={size === 'Large'} onPress={() => setSize('Large')} />
        </OptionGroup>

        <OptionGroup label="Milk">
          {MILKS.map((m) => (
            <OptionPill key={m} label={m} suffix={m === 'Oat' ? '+RM2' : undefined} selected={milk === m} onPress={() => setMilk(m)} />
          ))}
        </OptionGroup>

        <OptionGroup label="Sugar level">
          {SUGARS.map((s) => (
            <OptionPill key={s} label={s} selected={sugar === s} onPress={() => setSugar(s)} />
          ))}
        </OptionGroup>

        {item.isColdOption ? (
          <OptionGroup label="Ice level">
            {ICES.map((s) => (
              <OptionPill key={s} label={s} selected={ice === s} onPress={() => setIce(s)} />
            ))}
          </OptionGroup>
        ) : null}

        <OptionGroup label="Add-ons">
          {Object.keys(ADDON_PRICES).map((name) => (
            <OptionPill
              key={name}
              label={name}
              suffix={`+RM${ADDON_PRICES[name].toFixed(2)}`}
              selected={addons.includes(name)}
              onPress={() => toggleAddon(name)}
            />
          ))}
        </OptionGroup>

        <View style={styles.optGroup}>
          <Text style={styles.optLabel}>Note for barista</Text>
          <TextInput
            style={styles.note}
            multiline
            numberOfLines={2}
            placeholder="e.g. less foam please"
            placeholderTextColor={colors.coffeeLight}
            value={note}
            onChangeText={setNote}
          />
        </View>

        <View style={styles.qtyRow}>
          <Text style={styles.optLabel}>Quantity</Text>
          <QuantityStepper value={qty} onChange={setQty} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Add to cart" right={formatMYR(total)} onPress={onAdd} />
      </View>
    </SafeAreaView>
  );
}

function Header({ item }) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerIcWrap}>
        <Text style={styles.headerIc}>{item.imageEmoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.headerTitle}>{item.name}</Text>
        <Text style={styles.headerDesc}>{item.description}</Text>
      </View>
    </View>
  );
}

function OptionGroup({ label, children }) {
  return (
    <View style={styles.optGroup}>
      <Text style={styles.optLabel}>{label}</Text>
      <View style={styles.pillRow}>{children}</View>
    </View>
  );
}

function CloseButton({ onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.closeBtn}>
      <Text style={styles.closeBtnText}>✕</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  scroll: { padding: 20, paddingBottom: 20 },
  closeBtn: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line,
    alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-end', marginBottom: 4,
  },
  closeBtnText: { fontSize: 14, color: colors.espresso },
  headerRow: { flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 10 },
  headerIcWrap: { width: 64, height: 64, borderRadius: 16, backgroundColor: colors.creamAlt, alignItems: 'center', justifyContent: 'center' },
  headerIc: { fontSize: 30 },
  headerTitle: { fontFamily: fonts.display, fontSize: 19, color: colors.espresso },
  headerDesc: { fontFamily: fonts.body, fontSize: 12.5, color: colors.coffeeLight, marginTop: 4 },
  desc: { fontFamily: fonts.body, fontSize: 13, color: colors.coffee, marginTop: 8, lineHeight: 19 },
  optGroup: { marginTop: 16 },
  optLabel: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.espresso, marginBottom: 8 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap' },
  note: {
    borderWidth: 1.5, borderColor: colors.line, borderRadius: 12, padding: 12, fontFamily: fonts.body, fontSize: 13,
    backgroundColor: colors.white, color: colors.espresso, minHeight: 56, textAlignVertical: 'top',
  },
  qtyRow: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.cream },
});
