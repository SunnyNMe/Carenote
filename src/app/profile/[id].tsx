import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Avatar } from '@/components/bits';
import { Field } from '@/components/field';
import { KeyboardScroll } from '@/components/keyboard-scroll';
import { Panel } from '@/components/panel';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { BackHeader } from '@/components/screen-header';
import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';
import { EditorSection } from '@/features/care/components/editor-section';
import { ContactsEditor, IndependenceEditor, RoutineEditor } from '@/features/care/components/list-editors';
import { useProfileEditor } from '@/features/care/hooks/use-profile-editor';
import { longDate, plural, timeOf } from '@/features/care/utils/format';

const filledCount = (values: string[]) => values.filter((v) => v.trim()).length;
const status = (n: number, of: number) => (n ? `${n} of ${of} filled in` : 'Not started');

export default function ProfileEditorScreen() {
  const { id, fresh } = useLocalSearchParams<{ id: string; fresh?: string }>();
  const { profile, set, setNested, choosePhoto, askDelete } = useProfileEditor(id);

  if (!profile) {
    return (
      <View className="flex-1 bg-background px-5 pt-safe-offset-2 pb-safe-offset-4 gap-6">
        <BackHeader title="Profile not found" onBack={() => router.back()} />
      </View>
    );
  }

  const c = profile.communication;
  const f = profile.food;
  const s = profile.safety;
  const commN = filledCount(Object.values(c));
  const foodN = filledCount(Object.values(f));
  const safetyN = filledCount(Object.values(s));
  const isNew = fresh === '1';

  return (
    <KeyboardScroll
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4"
      bottomOffset={24}
      keyboardShouldPersistTaps="handled">
      <BackHeader
        title={profile.name || (isNew ? 'New profile' : 'Untitled')}
        subtitle={`Saved automatically · ${longDate(new Date(profile.updatedAt))}, ${timeOf(new Date(profile.updatedAt))}`}
        onBack={() => router.back()}
      />

      <Panel className="gap-4">
        <View className="flex-row items-center gap-4">
          <Pressable accessibilityRole="button" accessibilityLabel="Choose a photo" onPress={() => void choosePhoto()}>
            <Avatar uri={profile.photoUri} name={profile.name || '+'} size="lg" />
            <View className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-accent items-center justify-center">
              <Ionicons name="camera" size={14} color={Palette.white} />
            </View>
          </Pressable>
          <View className="flex-1 gap-1">
            <Txt variant="label" className="text-muted">
              About
            </Txt>
            <Txt variant="meta" className="text-muted">
              Only the name is needed. Fill in the rest whenever you have a minute.
            </Txt>
          </View>
        </View>
        <Field label="Name (required)" value={profile.name} placeholder="Ethan" autoFocus={isNew} onChangeText={(name) => set({ name })} />
        <View className="flex-row gap-3">
          <View className="w-24">
            <Field label="Age" value={profile.age} placeholder="9" keyboardType="number-pad" onChangeText={(age) => set({ age })} />
          </View>
          <View className="flex-1">
            <Field label="Likes to be called" value={profile.preferredName} placeholder="E" onChangeText={(preferredName) => set({ preferredName })} />
          </View>
        </View>
        <Field
          label="Short note"
          value={profile.supportNote}
          placeholder="Autism, non-speaking"
          hint="Shown under their name, in your own words."
          onChangeText={(supportNote) => set({ supportNote })}
        />
      </Panel>

      <EditorSection icon="chatbubbles" title="Communication" status={status(commN, 6)} filled={commN > 0} initiallyOpen={isNew}>
        <Txt variant="meta" className="text-muted">
          How do they show each of these? Words, signs, a device, sounds or gestures.
        </Txt>
        <Field label="Yes" value={c.yes} placeholder="Nods, or says ‘yeah’" onChangeText={(yes) => setNested('communication', { yes })} />
        <Field label="No" value={c.no} placeholder="Pushes item away" onChangeText={(no) => setNested('communication', { no })} />
        <Field label="Needs help" value={c.help} placeholder="Taps the ‘help’ button on the tablet" onChangeText={(help) => setNested('communication', { help })} />
        <Field label="In pain" value={c.pain} placeholder="Holds the sore spot, goes very quiet" onChangeText={(pain) => setNested('communication', { pain })} />
        <Field label="Bathroom" value={c.bathroom} placeholder="Shows the toilet picture card" onChangeText={(bathroom) => setNested('communication', { bathroom })} />
        <Field label="Anything else" value={c.other} multiline placeholder="Give time to answer. Short sentences work best." onChangeText={(other) => setNested('communication', { other })} />
      </EditorSection>

      <EditorSection
        icon="list"
        title="Daily routines"
        status={profile.routines.length ? plural(profile.routines.length, 'step', 'steps') : 'Not started'}
        filled={profile.routines.length > 0}>
        <RoutineEditor steps={profile.routines} onChange={(routines) => set({ routines })} />
      </EditorSection>

      <EditorSection icon="restaurant" title="Food" status={f.allergies.trim() ? `Allergies: ${f.allergies}` : status(foodN, 4)} filled={foodN > 0}>
        <Field label="Allergies" value={f.allergies} multiline placeholder="Peanuts (severe). EpiPen in the blue bag." onChangeText={(allergies) => setNested('food', { allergies })} hint="Always shown first on the sheet, in full." />
        <Field label="Foods to avoid" value={f.avoid} multiline placeholder="Whole grapes (choking)" onChangeText={(avoid) => setNested('food', { avoid })} />
        <Field label="Likes" value={f.likes} multiline placeholder="Pasta, apple slices, crackers" onChangeText={(likes) => setNested('food', { likes })} />
        <Field label="Dislikes" value={f.dislikes} multiline placeholder="Mixed textures, anything spicy" onChangeText={(dislikes) => setNested('food', { dislikes })} />
      </EditorSection>

      <EditorSection
        icon="pulse"
        title="Triggers and early signs"
        status={status(filledCount([profile.triggers, profile.earlySigns]), 2)}
        filled={Boolean(profile.triggers.trim() || profile.earlySigns.trim())}>
        <Field label="Triggers" value={profile.triggers} multiline placeholder="Loud hand dryers, sudden changes to the plan" onChangeText={(triggers) => set({ triggers })} />
        <Field label="Early signs" value={profile.earlySigns} multiline placeholder="Covers ears, paces, repeats a phrase" onChangeText={(earlySigns) => set({ earlySigns })} />
      </EditorSection>

      <EditorSection
        icon="heart"
        title="What helps, and what not to do"
        status={status(filledCount([profile.helps, profile.avoid]), 2)}
        filled={Boolean(profile.helps.trim() || profile.avoid.trim())}>
        <Field label="What helps" value={profile.helps} multiline placeholder="A quiet corner, headphones, counting down from 10 together" onChangeText={(helps) => set({ helps })} />
        <Field label="Please do NOT" value={profile.avoid} multiline placeholder="Raise your voice, or hold their hands" onChangeText={(avoid) => set({ avoid })} />
      </EditorSection>

      <EditorSection icon="shield-checkmark" title="Safety" status={status(safetyN, 4)} filled={safetyN > 0}>
        <Field label="Wandering" value={s.wandering} multiline placeholder="May leave without saying. Keep the front door chain on." onChangeText={(wandering) => setNested('safety', { wandering })} />
        <Field label="Water" value={s.water} multiline placeholder="Can’t swim. Stay within arm’s reach near any water." onChangeText={(water) => setNested('safety', { water })} />
        <Field label="Traffic" value={s.traffic} multiline placeholder="Hold hands in parking lots" onChangeText={(traffic) => setNested('safety', { traffic })} />
        <Field label="Other" value={s.other} multiline placeholder="Puts small objects in mouth" onChangeText={(other) => setNested('safety', { other })} />
      </EditorSection>

      <EditorSection icon="medkit" title="Medication notes" status={profile.medication.trim() ? 'Filled in' : 'Not started'} filled={Boolean(profile.medication.trim())}>
        <Field
          label="Notes"
          value={profile.medication}
          multiline
          placeholder="Write exactly what the prescription or doctor says, including times."
          hint="Copied to the sheet word for word. The app never suggests or changes doses."
          onChangeText={(medication) => set({ medication })}
        />
      </EditorSection>

      <EditorSection
        icon="call"
        title="Emergency contacts"
        status={profile.contacts.length ? plural(profile.contacts.length, 'contact', 'contacts') : 'Not provided'}
        filled={profile.contacts.length > 0}>
        <ContactsEditor contacts={profile.contacts} onChange={(contacts) => set({ contacts })} />
      </EditorSection>

      <EditorSection
        icon="walk"
        title="Independence"
        status={profile.independence.length ? plural(profile.independence.length, 'skill', 'skills') : 'Not started'}
        filled={profile.independence.length > 0}>
        <IndependenceEditor items={profile.independence} onChange={(independence) => set({ independence })} />
      </EditorSection>

      <View className="gap-3 pt-2">
        <PillButton
          label="New Handoff"
          tone="solid"
          arrow
          disabled={!profile.name.trim()}
          onPress={() => router.push({ pathname: '/handoff/new', params: { profileID: profile.id } })}
        />
        <PillButton label="Delete profile" icon="trash-outline" tone="danger" onPress={askDelete} />
      </View>
    </KeyboardScroll>
  );
}
