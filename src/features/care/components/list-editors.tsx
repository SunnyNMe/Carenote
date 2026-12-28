import { Ionicons } from '@expo/vector-icons';
import { Linking, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { IconName } from '@/components/bits';
import { PillSegments } from '@/components/choice-chips';
import { Field } from '@/components/field';
import { Image } from '@/components/image';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { Txt } from '@/components/txt';
import { Glyphs, Palette } from '@/constants/theme';
import type { EmergencyContact, IndependenceItem, IndependenceLevel, RoutineStep } from '@/features/care/types/care';
import { newID } from '@/features/care/utils/ids';
import { photoSource, pickPhoto } from '@/features/care/utils/photos';
import { confirmDelete } from '@/lib/confirm';
import { reflow } from '@/lib/motion';

function IconButton({ icon, label, onPress, disabled, tone = 'plain' }: { icon: IconName; label: string; onPress: () => void; disabled?: boolean; tone?: 'plain' | 'danger' }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      isDisabled={disabled}
      onPress={onPress}
      className={`w-10 h-10 rounded-full items-center justify-center ${tone === 'danger' ? 'bg-clay-soft' : 'bg-sage'} ${disabled ? 'opacity-40' : ''}`}>
      <Ionicons name={icon} size={18} color={tone === 'danger' ? Palette.clay : Palette.pine} />
    </Pressable>
  );
}

function move<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function RoutineEditor({ steps, onChange }: { steps: RoutineStep[]; onChange: (steps: RoutineStep[]) => void }) {
  const patch = (id: string, p: Partial<RoutineStep>) => onChange(steps.map((s) => (s.id === id ? { ...s, ...p } : s)));
  const addPhoto = async (id: string) => {
    const uri = await pickPhoto();
    if (uri) patch(id, { photoUri: uri });
  };
  return (
    <View className="gap-3">
      {steps.map((step, i) => {
        const src = photoSource(step.photoUri);
        return (
          <Animated.View key={step.id} layout={reflow} className="bg-background rounded-2xl p-3 gap-3">
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 rounded-full bg-accent items-center justify-center">
                <Txt variant="label" className="text-accent-foreground">
                  {i + 1}
                </Txt>
              </View>
              <View className="flex-1" />
              <IconButton icon={Glyphs.up} label={`Move step ${i + 1} up`} disabled={i === 0} onPress={() => onChange(move(steps, i, i - 1))} />
              <IconButton
                icon={Glyphs.down}
                label={`Move step ${i + 1} down`}
                disabled={i === steps.length - 1}
                onPress={() => onChange(move(steps, i, i + 1))}
              />
              <IconButton
                icon="trash-outline"
                tone="danger"
                label={`Remove step ${i + 1}`}
                onPress={() =>
                  confirmDelete({ title: 'Remove this step?', confirmLabel: 'Remove', onConfirm: () => onChange(steps.filter((s) => s.id !== step.id)) })
                }
              />
            </View>
            <View className="flex-row gap-3">
              <View className="w-28">
                <Field label="Time" value={step.time} placeholder="7:00 AM" onChangeText={(time) => patch(step.id, { time })} />
              </View>
              <View className="flex-1">
                <Field label="Step" value={step.text} placeholder="Brush teeth" onChangeText={(text) => patch(step.id, { text })} />
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={src ? 'Change step photo' : 'Add a photo for this step'}
              onPress={() => void addPhoto(step.id)}
              className="flex-row items-center gap-3">
              {src ? (
                <Image source={src} className="w-14 h-14 rounded-xl" contentFit="cover" accessibilityIgnoresInvertColors />
              ) : (
                <View className="w-14 h-14 rounded-xl bg-sage items-center justify-center">
                  <Ionicons name="image-outline" size={20} color={Palette.forest} />
                </View>
              )}
              <Txt variant="label" className="text-accent">
                {src ? 'Change photo' : 'Add photo (optional)'}
              </Txt>
            </Pressable>
          </Animated.View>
        );
      })}
      <PillButton label="Add a step" icon="add" onPress={() => onChange([...steps, { id: newID(), time: '', text: '' }])} />
      {steps.length > 1 ? (
        <Txt variant="meta" className="text-muted">
          Use the arrows to change the order.
        </Txt>
      ) : null}
    </View>
  );
}

export function ContactsEditor({ contacts, onChange }: { contacts: EmergencyContact[]; onChange: (c: EmergencyContact[]) => void }) {
  const patch = (id: string, p: Partial<EmergencyContact>) => onChange(contacts.map((c) => (c.id === id ? { ...c, ...p } : c)));
  return (
    <View className="gap-3">
      {contacts.map((c) => (
        <Animated.View key={c.id} layout={reflow} className="bg-background rounded-2xl p-3 gap-3">
          <Field label="Name" value={c.name} placeholder="Maria Rivera" onChangeText={(name) => patch(c.id, { name })} />
          <Field label="Relationship" value={c.relation} placeholder="Mom" onChangeText={(relation) => patch(c.id, { relation })} />
          <Field
            label="Phone"
            value={c.phone}
            placeholder="(555) 123-4567"
            keyboardType="phone-pad"
            onChangeText={(phone) => patch(c.id, { phone })}
          />
          <View className="flex-row gap-2">
            <PillButton
              label="Call"
              icon="call"
              tone="solid"
              className="flex-1"
              disabled={!c.phone.trim()}
              onPress={() => void Linking.openURL(`tel:${c.phone.replace(/[^\d+]/g, '')}`)}
            />
            <IconButton
              icon="trash-outline"
              tone="danger"
              label={`Remove ${c.name || 'contact'}`}
              onPress={() =>
                confirmDelete({ title: 'Remove this contact?', confirmLabel: 'Remove', onConfirm: () => onChange(contacts.filter((x) => x.id !== c.id)) })
              }
            />
          </View>
        </Animated.View>
      ))}
      <PillButton label="Add a contact" icon="person-add-outline" onPress={() => onChange([...contacts, { id: newID(), name: '', relation: '', phone: '' }])} />
    </View>
  );
}

const LEVELS: { value: IndependenceLevel; label: string }[] = [
  { value: 'alone', label: 'Alone' },
  { value: 'reminder', label: 'Reminder' },
  { value: 'help', label: 'Help' },
];

export function IndependenceEditor({ items, onChange }: { items: IndependenceItem[]; onChange: (i: IndependenceItem[]) => void }) {
  const patch = (id: string, p: Partial<IndependenceItem>) => onChange(items.map((x) => (x.id === id ? { ...x, ...p } : x)));
  return (
    <View className="gap-3">
      <Txt variant="meta" className="text-muted">
        Alone: can do it alone. Reminder: needs a reminder. Help: needs help.
      </Txt>
      {items.map((item) => (
        <Animated.View key={item.id} layout={reflow} className="bg-background rounded-2xl p-3 gap-3">
          <View className="flex-row items-end gap-2">
            <View className="flex-1">
              <Field label="Skill" value={item.skill} placeholder="Getting dressed" onChangeText={(skill) => patch(item.id, { skill })} />
            </View>
            <IconButton
              icon="trash-outline"
              tone="danger"
              label={`Remove ${item.skill || 'skill'}`}
              onPress={() =>
                confirmDelete({ title: 'Remove this skill?', confirmLabel: 'Remove', onConfirm: () => onChange(items.filter((x) => x.id !== item.id)) })
              }
            />
          </View>
          <PillSegments<IndependenceLevel> options={LEVELS} value={item.level} onChange={(level) => patch(item.id, { level })} />
        </Animated.View>
      ))}
      <PillButton label="Add a skill" icon="add" onPress={() => onChange([...items, { id: newID(), skill: '', level: 'reminder' }])} />
    </View>
  );
}
