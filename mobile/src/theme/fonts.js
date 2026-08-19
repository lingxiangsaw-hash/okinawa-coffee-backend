// Loads the two brand typefaces:
// - PlayfairDisplay: the elegant high-contrast serif used for headings
//   (echoes "Drinks Menu" / "Sourdough Sandwiches" on the physical menu)
// - Inter: a clean body/UI face for everything else
//
// Usage: const [fontsLoaded] = useAppFonts(); then style with fonts.display / fonts.body

import { useFonts, PlayfairDisplay_600SemiBold, PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';

export function useAppFonts() {
  return useFonts({
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
}

export const fonts = {
  display: 'PlayfairDisplay_700Bold',
  displaySemi: 'PlayfairDisplay_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
};
