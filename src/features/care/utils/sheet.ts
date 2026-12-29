import type { Handoff, IndependenceLevel, Profile, SectionKey } from '@/features/care/types/care';
import { longDate } from '@/features/care/utils/format';

export interface SheetItem {
  label: string;
  value: string;
  phone?: string;
}

export interface SheetBlock {
  key: string;
  title: string;
  items: SheetItem[];
  checklist?: string[];
}

export interface SheetModel {
  name: string;
  subtitle: string;
  lastUpdated: string;
  handoffLine: string;
  safety: SheetItem[];
  blocks: SheetBlock[];
}

export const SECTION_LABELS: Record<SectionKey, string> = {
  communication: 'Communication',
  routines: 'Daily routines',
  food: 'Food',
  triggers: 'Triggers and early signs',
  helps: 'What helps',
  medication: 'Medication notes',
  independence: 'Independence',
};

export const SECTION_ORDER: SectionKey[] = [
  'medication',
  'communication',
  'routines',
  'triggers',
  'helps',
  'food',
  'independence',
];

export const LEVEL_LABELS: Record<IndependenceLevel, string> = {
  alone: 'Can do alone',
  reminder: 'Needs a reminder',
  help: 'Needs help',
};

export const NOT_PROVIDED = 'Not provided';

export const DISCLAIMER =
  'Information provided by the caregiver. Not medical advice. In an emergency, call your local emergency number.';

function filled(items: SheetItem[]): SheetItem[] {
  return items.filter((i) => i.value.trim().length > 0);
}

function sectionBlock(profile: Profile, key: SectionKey): SheetBlock | null {
  if (key === 'communication') {
    const c = profile.communication;
    const items = filled([
      { label: 'Yes', value: c.yes },
      { label: 'No', value: c.no },
      { label: 'Needs help', value: c.help },
      { label: 'Pain', value: c.pain },
      { label: 'Bathroom', value: c.bathroom },
      { label: 'Good to know', value: c.other },
    ]);
    return items.length ? { key, title: SECTION_LABELS[key], items } : null;
  }
  if (key === 'routines') {
    const items = profile.routines
      .filter((r) => r.text.trim())
      .map((r) => ({ label: r.time.trim() || '—', value: r.text }));
    return items.length ? { key, title: SECTION_LABELS[key], items } : null;
  }
  if (key === 'food') {
    const items = filled([
      { label: 'Likes', value: profile.food.likes },
      { label: 'Dislikes', value: profile.food.dislikes },
    ]);
    return items.length ? { key, title: SECTION_LABELS[key], items } : null;
  }
  if (key === 'triggers') {
    const items = filled([
      { label: 'Triggers', value: profile.triggers },
      { label: 'Early signs of stress', value: profile.earlySigns },
    ]);
    return items.length ? { key, title: SECTION_LABELS[key], items } : null;
  }
  if (key === 'helps') {
    const items = filled([
      { label: 'What helps', value: profile.helps },
      { label: 'Please do NOT', value: profile.avoid },
    ]);
    return items.length ? { key, title: 'What helps, and what not to do', items } : null;
  }
  if (key === 'medication') {
    const items = filled([{ label: 'Notes from the caregiver', value: profile.medication }]);
    return items.length ? { key, title: SECTION_LABELS[key], items } : null;
  }
  const items = profile.independence
    .filter((i) => i.skill.trim())
    .map((i) => ({ label: i.skill, value: LEVEL_LABELS[i.level] }));
  return items.length ? { key, title: SECTION_LABELS[key], items } : null;
}

function todayBlock(handoff: Handoff): SheetBlock | null {
  const time = [handoff.start, handoff.end].filter(Boolean).join(' – ');
  const items = filled([
    { label: 'Helper', value: handoff.helperName },
    { label: 'Date', value: handoff.date ? longDate(handoff.date) : '' },
    { label: 'Time', value: time },
    { label: 'Plan', value: handoff.plan },
    { label: 'Mood', value: handoff.mood },
    { label: 'Sleep', value: handoff.sleep },
    { label: 'Special notes', value: handoff.notes },
  ]);
  const checklist = handoff.tasks.map((t) => t.text).filter((t) => t.trim());
  if (!items.length && !checklist.length) return null;
  return { key: 'today', title: 'Today', items, checklist };
}

export function buildSheet(profile: Profile, handoff: Handoff): SheetModel {
  const s = profile.safety;
  const safety: SheetItem[] = [
    { label: 'Allergies', value: profile.food.allergies.trim() || NOT_PROVIDED },
    ...filled([
      { label: 'Foods to avoid', value: profile.food.avoid },
      { label: 'Wandering', value: s.wandering },
      { label: 'Water', value: s.water },
      { label: 'Traffic', value: s.traffic },
      { label: 'Other risks', value: s.other },
    ]),
  ];
  const contacts = profile.contacts.filter((c) => c.name.trim() || c.phone.trim());
  if (!contacts.length) safety.push({ label: 'Emergency contacts', value: NOT_PROVIDED });
  contacts.forEach((c, i) =>
    safety.push({
      label: i === 0 ? 'Emergency contacts' : '',
      value: [c.name, c.relation ? `(${c.relation})` : '', c.phone].filter(Boolean).join('  '),
      phone: c.phone,
    }),
  );

  const included = SECTION_ORDER.filter((k) => handoff.sections.includes(k));
  const blocks: SheetBlock[] = [];
  const pushIf = (b: SheetBlock | null) => {
    if (b) blocks.push(b);
  };
  if (included.includes('medication')) pushIf(sectionBlock(profile, 'medication'));
  if (included.includes('communication')) pushIf(sectionBlock(profile, 'communication'));
  pushIf(todayBlock(handoff));
  included
    .filter((k) => k !== 'medication' && k !== 'communication')
    .forEach((k) => pushIf(sectionBlock(profile, k)));

  const bits = [profile.age ? `Age ${profile.age}` : '', profile.preferredName ? `Likes to be called ${profile.preferredName}` : ''];
  return {
    name: profile.name || 'Untitled',
    subtitle: bits.filter(Boolean).join(' · '),
    lastUpdated: longDate(new Date(profile.updatedAt)),
    handoffLine: [handoff.helperName ? `For ${handoff.helperName}` : '', handoff.date ? longDate(handoff.date) : '']
      .filter(Boolean)
      .join(' · '),
    safety,
    blocks,
  };
}
