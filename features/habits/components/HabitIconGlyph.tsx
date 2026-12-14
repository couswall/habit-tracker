import {HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';
import {HABIT_ICON_GLYPHS} from '@/features/habits/constants/habit-icon.glyphs';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';

// An emoji is sized by its font, a Lucide icon by its box, so each size sets both.
const sizes = {
  small: {icon: 'size-4', emoji: 'text-base'},
  medium: {icon: 'size-5', emoji: 'text-xl'},
  large: {icon: 'size-[1.375rem]', emoji: 'text-[1.375rem]'},
};

// Decorative: the surrounding control or text names the icon.
const HabitIconGlyph = ({icon, size}: {icon: HabitIcon; size: keyof typeof sizes}) => {
  if (icon.type === HABIT_ICON_TYPE.EMOJI) {
    return (
      <span aria-hidden="true" className={`leading-none ${sizes[size].emoji}`}>
        {icon.value}
      </span>
    );
  }

  const Glyph = HABIT_ICON_GLYPHS[icon.name];
  return <Glyph aria-hidden="true" className={sizes[size].icon} />;
};

export default HabitIconGlyph;
