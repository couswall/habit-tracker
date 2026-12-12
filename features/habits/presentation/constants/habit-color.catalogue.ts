export interface HabitColorOption {
  value: string;
  label: string;
}

export const HABIT_COLOR = {
  CORAL: {value: '#F87171', label: 'Coral'},
  ROSE: {value: '#E78BA7', label: 'Rose'},
  PINK: {value: '#E49ACB', label: 'Pink'},
  PEACH: {value: '#E9A17B', label: 'Peach'},
  ORANGE: {value: '#E5A05B', label: 'Orange'},
  AMBER: {value: '#DDB65F', label: 'Amber'},
  YELLOW: {value: '#E4D477', label: 'Yellow'},
  LIME: {value: '#B4CE78', label: 'Lime'},
  GREEN: {value: '#81C995', label: 'Green'},
  EMERALD: {value: '#5BBF9C', label: 'Emerald'},
  MINT: {value: '#8BD5BB', label: 'Mint'},
  TEAL: {value: '#64C4C0', label: 'Teal'},
  CYAN: {value: '#67C8DC', label: 'Cyan'},
  SKY: {value: '#5DADE2', label: 'Sky'},
  BLUE: {value: '#7B9FE8', label: 'Blue'},
  INDIGO: {value: '#9299E5', label: 'Indigo'},
  VIOLET: {value: '#A69AE8', label: 'Violet'},
  LAVENDER: {value: '#BE93D4', label: 'Lavender'},
  SLATE: {value: '#94A3B8', label: 'Slate'},
  TAUPE: {value: '#B5A394', label: 'Taupe'},
} as const satisfies Record<string, HabitColorOption>;

export const HABIT_COLOR_CATALOGUE: HabitColorOption[] = Object.values(HABIT_COLOR);

export const DEFAULT_HABIT_COLOR = HABIT_COLOR.SKY.value;

// Shown inline in the habit form; the rest of the catalogue opens from the + button.
const QUICK_HABIT_COLORS: HabitColorOption[] = [
  HABIT_COLOR.SKY,
  HABIT_COLOR.GREEN,
  HABIT_COLOR.LAVENDER,
  HABIT_COLOR.PEACH,
];

// Values are uppercase hex: the domain schema normalises them, so plain equality is safe.
const findHabitColor = (value: string): HabitColorOption =>
  HABIT_COLOR_CATALOGUE.find((color) => color.value === value) ?? {value, label: 'Custom colour'};

// A colour chosen from the catalogue joins the inline row so the selection stays visible.
export const inlineHabitColors = (value: string): HabitColorOption[] =>
  QUICK_HABIT_COLORS.some((color) => color.value === value)
    ? QUICK_HABIT_COLORS
    : [...QUICK_HABIT_COLORS, findHabitColor(value)];
