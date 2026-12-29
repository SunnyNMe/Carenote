import { Ionicons } from '@expo/vector-icons';

import { Glyphs, Palette } from '@/constants/theme';

/** The trailing arrow on a pressable card. Only render it inside something tappable. */
export function Disclosure({ color = Palette.pine, size = 18 }: { color?: string; size?: number }) {
  return <Ionicons name={Glyphs.disclosure} size={size} color={color} />;
}
