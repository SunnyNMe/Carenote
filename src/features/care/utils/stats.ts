import type { Handoff, Profile } from '@/features/care/types/care';

const has = (s: string) => s.trim().length > 0;

/** The four things a sitter must have: allergies, emergency contacts, how they communicate, safety risks. */
export function essentials(p: Profile): { done: number; total: number; missing: string[] } {
  const checks: [string, boolean][] = [
    ['Allergies', has(p.food.allergies)],
    ['Emergency contacts', p.contacts.some((c) => has(c.phone))],
    ['Communication', Object.values(p.communication).some(has)],
    ['Safety', Object.values(p.safety).some(has)],
  ];
  return {
    done: checks.filter(([, ok]) => ok).length,
    total: checks.length,
    missing: checks.filter(([, ok]) => !ok).map(([label]) => label),
  };
}

export function profileCounts(p: Profile) {
  return {
    routines: p.routines.filter((r) => has(r.text)).length,
    communication: Object.values(p.communication).filter(has).length,
    safety: Object.values(p.safety).filter(has).length + (has(p.food.allergies) ? 1 : 0),
    contacts: p.contacts.filter((c) => has(c.name) || has(c.phone)).length,
  };
}

export function handoffCounts(h: Handoff) {
  return {
    tasks: h.tasks.filter((t) => has(t.text)).length,
    notes: [h.plan, h.notes, h.mood, h.sleep].filter(has).length,
  };
}

export function supportLine(p: Profile): string {
  return [p.age ? `Age ${p.age}` : '', p.supportNote].filter(Boolean).join(' · ');
}

export function handoffSummary(h: Handoff, p?: Profile): string {
  const first = [h.plan, h.notes].find(has);
  if (first) return first.trim().split('\n')[0];
  return `Care sheet for ${p?.preferredName || p?.name || 'today'}.`;
}
