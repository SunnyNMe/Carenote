import { Ionicons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { IconDisc, type IconName } from '@/components/bits';
import { Panel } from '@/components/panel';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Glyphs, Palette } from '@/constants/theme';
import { fadeIn } from '@/lib/motion';

interface EditorSectionProps {
  icon: IconName;
  title: string;
  status: string;
  filled: boolean;
  initiallyOpen?: boolean;
  children: ReactNode;
}

/** One short, collapsible part of the profile editor. Closed, it shows what's been filled in. */
export function EditorSection({ icon, title, status, filled, initiallyOpen, children }: EditorSectionProps) {
  const [open, setOpen] = useState(Boolean(initiallyOpen));
  return (
    <Panel tone={open ? 'paper' : 'sage'} className="gap-4">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${title}. ${status}`}
        onPress={() => setOpen(!open)}
        className="flex-row items-center gap-3">
        <IconDisc icon={icon} size="sm" />
        <View className="flex-1">
          <Txt variant="heading">{title}</Txt>
          <View className="flex-row items-center gap-1.5">
            {filled ? <Ionicons name="checkmark-circle" size={14} color={Palette.forest} /> : null}
            <Txt variant="meta" className="text-muted" numberOfLines={1}>
              {status}
            </Txt>
          </View>
        </View>
        <Ionicons name={open ? Glyphs.up : Glyphs.down} size={20} color={Palette.pine} />
      </Pressable>
      {open ? (
        <Animated.View entering={fadeIn} className="gap-4">
          {children}
        </Animated.View>
      ) : null}
    </Panel>
  );
}
