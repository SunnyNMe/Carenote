import type { Entry, StampCardView } from '@/features/gym/types/gym';
import { CARD_SIZE } from '@/features/gym/utils/seed';

/** Every day with at least one entry, oldest first. One day is one stamp, however many workouts. */
export function gymDays(entries: Entry[]): string[] {
  return [...new Set(entries.map((e) => e.day))].sort();
}

/** The stamp cards: completed ones (10 days each) and the card being filled now, last. */
export function stampCards(entries: Entry[], cardRewards: Record<number, string>, currentReward: string): StampCardView[] {
  const days = gymDays(entries);
  const cards: StampCardView[] = [];
  for (let i = 0; i * CARD_SIZE < days.length; i++) {
    const slice = days.slice(i * CARD_SIZE, (i + 1) * CARD_SIZE);
    const complete = slice.length === CARD_SIZE;
    cards.push({ index: i, days: slice, complete, reward: complete ? cardRewards[i] ?? currentReward : currentReward });
  }
  const last = cards[cards.length - 1];
  if (!last || last.complete) cards.push({ index: cards.length, days: [], complete: false, reward: currentReward });
  return cards;
}
