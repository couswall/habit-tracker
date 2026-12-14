import {z} from 'zod';

import {HABIT_ICON_NAMES, HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';

const graphemes = new Intl.Segmenter(undefined, {granularity: 'grapheme'});

// One user-perceived character that renders as an emoji: a pictograph, a flag made of
// regional indicators, or a keycap such as 1️⃣ (U+20E3). Plain letters and digits do not count.
const EMOJI_PATTERN = /\p{Extended_Pictographic}|\p{Regional_Indicator}|⃣/u;

const isSingleEmoji = (text: string) =>
  EMOJI_PATTERN.test(text) && Array.from(graphemes.segment(text)).length === 1;

export const habitEmojiSchema = z.string().trim().refine(isSingleEmoji, 'Enter a single emoji.');

export const habitIconSchema = z.discriminatedUnion('type', [
  z.strictObject({type: z.literal(HABIT_ICON_TYPE.ICON), name: z.enum(HABIT_ICON_NAMES)}),
  z.strictObject({type: z.literal(HABIT_ICON_TYPE.EMOJI), value: habitEmojiSchema}),
]);

export type HabitIcon = z.infer<typeof habitIconSchema>;
export type HabitIconType = HabitIcon['type'];
