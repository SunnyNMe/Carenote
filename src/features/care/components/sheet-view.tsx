import { Ionicons } from '@expo/vector-icons';
import { Linking, View } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

import { Avatar } from '@/components/bits';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Palette, Shadow } from '@/constants/theme';
import type { SheetItem, SheetModel } from '@/features/care/utils/sheet';
import { DISCLAIMER, NOT_PROVIDED } from '@/features/care/utils/sheet';

function Item({ item }: { item: SheetItem }) {
  const missing = item.value === NOT_PROVIDED;
  return (
    <View className="gap-0.5">
      {item.label ? (
        <Txt variant="tiny" className="text-muted">
          {item.label.toUpperCase()}
        </Txt>
      ) : null}
      {item.phone ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Call ${item.value}`}
          onPress={() => void Linking.openURL(`tel:${item.phone?.replace(/[^\d+]/g, '')}`)}
          className="flex-row items-center gap-2">
          <Ionicons name="call" size={14} color={Palette.forest} />
          <Txt variant="body" className="flex-1 text-accent">
            {item.value}
          </Txt>
        </Pressable>
      ) : (
        <Txt variant="body" className={missing ? 'text-muted' : 'text-foreground'} style={missing ? { fontStyle: 'italic' } : undefined}>
          {item.value}
        </Txt>
      )}
    </View>
  );
}

interface SheetViewProps {
  model: SheetModel;
  photoUri?: string;
  safetyStyle?: AnimatedStyle<ViewStyle>;
}

/** The sheet as the helper will read it: same order as the PDF, safety box first. */
export function SheetView({ model, photoUri, safetyStyle }: SheetViewProps) {
  return (
    <View className="bg-paper rounded-3xl border border-hairline p-5 gap-5" style={{ boxShadow: Shadow.sheet }}>
      <View className="flex-row items-center gap-3">
        <Avatar uri={photoUri} name={model.name} />
        <View className="flex-1">
          <Txt variant="title">{model.name}</Txt>
          {model.subtitle ? (
            <Txt variant="meta" className="text-muted">
              {model.subtitle}
            </Txt>
          ) : null}
          {model.handoffLine ? (
            <Txt variant="meta" className="text-accent">
              {model.handoffLine}
            </Txt>
          ) : null}
        </View>
      </View>

      <Animated.View style={safetyStyle} className="border-2 border-clay bg-clay-soft rounded-2xl p-4 gap-3">
        <View className="flex-row items-center gap-2">
          <Ionicons name="warning" size={18} color={Palette.clay} />
          <Txt variant="heading" className="flex-1 text-danger">
            Safety first: allergies, risks and who to call
          </Txt>
        </View>
        {model.safety.map((item, i) => (
          <Item key={`${item.label}-${i}`} item={item} />
        ))}
      </Animated.View>

      {model.blocks.map((block) => (
        <View key={block.key} className="gap-3">
          <View className="gap-1.5">
            <Txt variant="heading">{block.title}</Txt>
            <View className="h-px bg-hairline" />
          </View>
          {block.items.map((item, i) => (
            <Item key={`${item.label}-${i}`} item={item} />
          ))}
          {block.checklist?.length ? (
            <View className="gap-2">
              <Txt variant="tiny" className="text-muted">
                TASKS
              </Txt>
              {block.checklist.map((task, i) => (
                <View key={`${task}-${i}`} className="flex-row items-center gap-2">
                  <Ionicons name="square-outline" size={18} color={Palette.forest} />
                  <Txt variant="body" className="flex-1">
                    {task}
                  </Txt>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      ))}

      <View className="gap-1 pt-1">
        <View className="h-px bg-hairline" />
        <Txt variant="tiny" className="text-muted">
          Last updated {model.lastUpdated}. {DISCLAIMER}
        </Txt>
      </View>
    </View>
  );
}
