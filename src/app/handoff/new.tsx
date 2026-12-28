import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Switch } from 'heroui-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Avatar } from '@/components/bits';
import { ChoiceChips } from '@/components/choice-chips';
import { DateTimeField } from '@/components/date-time-field';
import { Field } from '@/components/field';
import { KeyboardScroll } from '@/components/keyboard-scroll';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { useHandoffForm } from '@/features/care/hooks/use-handoff-form';
import { possessive } from '@/features/care/utils/format';
import { SECTION_LABELS, SECTION_ORDER } from '@/features/care/utils/sheet';
import { confirmDelete } from '@/lib/confirm';
import { reflow } from '@/lib/motion';

const MOODS = ['Calm', 'Cheerful', 'Tired', 'Anxious', 'Unsettled'];
const SLEEP = ['Slept well', 'Restless', 'Little sleep'];

export default function NewHandoffScreen() {
  const params = useLocalSearchParams<{ profileID?: string; from?: string; edit?: string }>();
  const { draft, profile, set, toggleSection, addTask, setTask, dropTask, preview, isEdit } = useHandoffForm(params);
  const name = profile?.name || 'Untitled';

  return (
    <KeyboardScroll
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4"
      bottomOffset={24}
      keyboardShouldPersistTaps="handled">
      <BackHeader
        title={isEdit ? 'Edit handoff' : params.from ? 'Duplicate handoff' : 'New Handoff'}
        subtitle={params.from ? 'Copied from the earlier sheet. Change only what’s new today.' : 'Add today’s notes. Everything is optional.'}
        onBack={() => router.back()}
        right={
          <View className="flex-row items-center gap-2 bg-sage rounded-full pl-1 pr-3.5 py-1">
            <Avatar uri={profile?.photoUri} name={name} size="sm" />
            <Txt variant="label">{name}</Txt>
          </View>
        }
      />

      <Panel className="gap-4">
        <Txt variant="title">Who and when</Txt>
        <Field label="Helper’s name" value={draft.helperName} placeholder="Jordan" autoCapitalize="words" onChangeText={(helperName) => set({ helperName })} />
        <DateTimeField label="Date" mode="date" value={draft.date} onChange={(date) => set({ date })} />
        <View className="flex-row gap-3">
          <View className="flex-1">
            <DateTimeField label="Start" mode="time" value={draft.start} onChange={(start) => set({ start })} />
          </View>
          <View className="flex-1">
            <DateTimeField label="End" mode="time" value={draft.end} onChange={(end) => set({ end })} />
          </View>
        </View>
      </Panel>

      <Panel className="gap-4">
        <Txt variant="title">Today</Txt>
        <Field label="Today’s plan" value={draft.plan} multiline placeholder="Park after lunch, quiet time at 3, pizza for dinner." onChangeText={(plan) => set({ plan })} />
        <View className="gap-2">
          <Txt variant="label">Mood this morning</Txt>
          <ChoiceChips options={MOODS} value={draft.mood} onChange={(mood) => set({ mood })} allowClear />
        </View>
        <View className="gap-2">
          <Txt variant="label">Sleep last night</Txt>
          <ChoiceChips options={SLEEP} value={draft.sleep} onChange={(sleep) => set({ sleep })} allowClear />
        </View>
        <Field label="Special notes" value={draft.notes} multiline placeholder="Grandma visits at 4. New shoes may rub a little." onChangeText={(notes) => set({ notes })} />
      </Panel>

      <Panel className="gap-3">
        <Txt variant="title">Task checklist</Txt>
        {draft.tasks.map((t, i) => (
          <Animated.View key={t.id} layout={reflow} className="flex-row items-center gap-2">
            <Ionicons name="square-outline" size={22} color={Palette.forest} />
            <View className="flex-1">
              <Field value={t.text} placeholder={i === 0 ? 'Lunch at 12:00' : 'Another task'} onChangeText={(text) => setTask(t.id, text)} accessibilityLabel={`Task ${i + 1}`} />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove task ${i + 1}`}
              onPress={() => (t.text.trim() ? confirmDelete({ title: 'Remove this task?', confirmLabel: 'Remove', onConfirm: () => dropTask(t.id) }) : dropTask(t.id))}
              className="w-10 h-10 rounded-full bg-clay-soft items-center justify-center">
              <Ionicons name="close" size={18} color={Palette.clay} />
            </Pressable>
          </Animated.View>
        ))}
        <PillButton label="Add a task" icon="add" onPress={addTask} />
      </Panel>

      <Panel className="gap-3">
        <Txt variant="title">What goes on the sheet</Txt>
        <View className="flex-row items-center gap-3 bg-clay-soft rounded-2xl p-3">
          <Ionicons name="shield-checkmark" size={20} color={Palette.clay} />
          <View className="flex-1">
            <Txt variant="heading">Allergies, safety and contacts</Txt>
            <Txt variant="meta" className="text-muted">
              Always included, always first
            </Txt>
          </View>
          <Ionicons name="lock-closed" size={16} color={Palette.clay} />
        </View>
        {SECTION_ORDER.map((key) => (
          <View key={key} className="flex-row items-center justify-between py-1.5">
            <Txt variant="body">{SECTION_LABELS[key]}</Txt>
            <Switch isSelected={draft.sections.includes(key)} onSelectedChange={() => toggleSection(key)} accessibilityLabel={`Include ${SECTION_LABELS[key]}`} />
          </View>
        ))}
        <Txt variant="meta" className="text-muted">
          Sections with nothing written in are left off automatically.
        </Txt>
      </Panel>

      <PillButton label="Preview sheet" icon="document-text-outline" tone="solid" arrow onPress={preview} disabled={!profile} />
      {profile ? null : (
        <Txt variant="meta" className="text-danger text-center">
          This person’s profile no longer exists.
        </Txt>
      )}
      <Txt variant="meta" className="text-muted text-center">
        {possessive(name)} profile details are added for you.
      </Txt>
    </KeyboardScroll>
  );
}
