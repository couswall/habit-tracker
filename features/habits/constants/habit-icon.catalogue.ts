import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';

export const HABIT_ICON_TYPE = {
  ICON: 'icon',
  EMOJI: 'emoji',
} as const;

// The names are stored with the habit and map to Lucide icons in habit-icon.glyphs.
export const HABIT_ICON_CATEGORIES = [
  {
    id: 'health',
    label: 'Health & wellness',
    icons: [
      {name: 'heart', label: 'Heart'},
      {name: 'heart-pulse', label: 'Heart pulse'},
      {name: 'pill', label: 'Pill'},
      {name: 'stethoscope', label: 'Stethoscope'},
      {name: 'bed', label: 'Bed'},
      {name: 'droplets', label: 'Droplets'},
      {name: 'activity', label: 'Activity'},
      {name: 'bandage', label: 'Bandage'},
    ],
  },
  {
    id: 'fitness',
    label: 'Sports & fitness',
    icons: [
      {name: 'dumbbell', label: 'Dumbbell'},
      {name: 'bike', label: 'Bike'},
      {name: 'footprints', label: 'Footprints'},
      {name: 'timer', label: 'Timer'},
      {name: 'trophy', label: 'Trophy'},
      {name: 'target', label: 'Target'},
      {name: 'mountain', label: 'Mountain'},
      {name: 'flame', label: 'Flame'},
    ],
  },
  {
    id: 'food',
    label: 'Food & drink',
    icons: [
      {name: 'apple', label: 'Apple'},
      {name: 'coffee', label: 'Coffee'},
      {name: 'utensils', label: 'Utensils'},
      {name: 'cooking-pot', label: 'Cooking pot'},
      {name: 'carrot', label: 'Carrot'},
      {name: 'banana', label: 'Banana'},
      {name: 'sandwich', label: 'Sandwich'},
      {name: 'glass-water', label: 'Glass of water'},
    ],
  },
  {
    id: 'learning',
    label: 'Learning & education',
    icons: [
      {name: 'book', label: 'Book'},
      {name: 'book-open', label: 'Book open'},
      {name: 'graduation-cap', label: 'Graduation cap'},
      {name: 'languages', label: 'Languages'},
      {name: 'pencil', label: 'Pencil'},
      {name: 'brain', label: 'Brain'},
      {name: 'library', label: 'Library'},
      {name: 'notebook', label: 'Notebook'},
    ],
  },
  {
    id: 'productivity',
    label: 'Work & productivity',
    icons: [
      {name: 'briefcase', label: 'Briefcase'},
      {name: 'laptop', label: 'Laptop'},
      {name: 'calendar', label: 'Calendar'},
      {name: 'list-checks', label: 'List checks'},
      {name: 'clock', label: 'Clock'},
      {name: 'alarm-clock', label: 'Alarm clock'},
      {name: 'clipboard', label: 'Clipboard'},
      {name: 'check-circle', label: 'Check circle'},
    ],
  },
  {
    id: 'mindfulness',
    label: 'Mindfulness & self-care',
    icons: [
      {name: 'sun', label: 'Sun'},
      {name: 'moon', label: 'Moon'},
      {name: 'flower', label: 'Flower'},
      {name: 'leaf', label: 'Leaf'},
      {name: 'sparkles', label: 'Sparkles'},
      {name: 'smile', label: 'Smile'},
      {name: 'wind', label: 'Wind'},
      {name: 'cloud-sun', label: 'Cloud sun'},
    ],
  },
  {
    id: 'creativity',
    label: 'Creativity & hobbies',
    icons: [
      {name: 'music', label: 'Music'},
      {name: 'guitar', label: 'Guitar'},
      {name: 'camera', label: 'Camera'},
      {name: 'palette', label: 'Palette'},
      {name: 'paintbrush', label: 'Paintbrush'},
      {name: 'pen-tool', label: 'Pen tool'},
      {name: 'mic', label: 'Mic'},
      {name: 'film', label: 'Film'},
    ],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle & home',
    icons: [
      {name: 'home', label: 'Home'},
      {name: 'shirt', label: 'Shirt'},
      {name: 'shopping-bag', label: 'Shopping bag'},
      {name: 'dog', label: 'Dog'},
      {name: 'cat', label: 'Cat'},
      {name: 'sprout', label: 'Sprout'},
      {name: 'car', label: 'Car'},
      {name: 'plane', label: 'Plane'},
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icons: [
      {name: 'wallet', label: 'Wallet'},
      {name: 'piggy-bank', label: 'Piggy bank'},
      {name: 'coins', label: 'Coins'},
      {name: 'banknote', label: 'Banknote'},
      {name: 'credit-card', label: 'Credit card'},
      {name: 'chart-no-axes-column', label: 'Bar chart'},
      {name: 'receipt', label: 'Receipt'},
      {name: 'calculator', label: 'Calculator'},
    ],
  },
  {
    id: 'social',
    label: 'Social & relationships',
    icons: [
      {name: 'users', label: 'Users'},
      {name: 'user-round', label: 'User'},
      {name: 'message-circle', label: 'Message circle'},
      {name: 'phone', label: 'Phone'},
      {name: 'handshake', label: 'Handshake'},
      {name: 'gift', label: 'Gift'},
      {name: 'heart-handshake', label: 'Heart handshake'},
      {name: 'mail', label: 'Mail'},
    ],
  },
  {
    id: 'general',
    label: 'General & others',
    icons: [
      {name: 'star', label: 'Star'},
      {name: 'flag', label: 'Flag'},
      {name: 'bookmark', label: 'Bookmark'},
      {name: 'bell', label: 'Bell'},
      {name: 'zap', label: 'Zap'},
      {name: 'sunrise', label: 'Sunrise'},
      {name: 'compass', label: 'Compass'},
      {name: 'circle', label: 'Circle'},
    ],
  },
] as const;

export type HabitIconName = (typeof HABIT_ICON_CATEGORIES)[number]['icons'][number]['name'];

export const HABIT_ICON_NAMES = HABIT_ICON_CATEGORIES.flatMap(({icons}) =>
  icons.map(({name}) => name)
);

export const DEFAULT_HABIT_ICON: HabitIcon = {type: HABIT_ICON_TYPE.ICON, name: 'star'};
