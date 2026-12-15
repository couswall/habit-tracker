import {HABIT_ICON_TYPE} from '@/features/habits/constants/habit-icon.catalogue';
import {HABIT_ICON_GLYPHS} from '@/features/habits/constants/habit-icon.glyphs';
import {HABIT_ICON_GLYPH_SIZE} from '@/features/habits/constants/habit-icon.styles';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';

const HabitIconGlyph = ({
  icon,
  size,
}: {
  icon: HabitIcon;
  size: keyof typeof HABIT_ICON_GLYPH_SIZE;
}) => {
  if (icon.type === HABIT_ICON_TYPE.EMOJI) {
    return (
      <span aria-hidden="true" className={`leading-none ${HABIT_ICON_GLYPH_SIZE[size].emoji}`}>
        {icon.value}
      </span>
    );
  }

  const Glyph = HABIT_ICON_GLYPHS[icon.name];
  return <Glyph aria-hidden="true" className={HABIT_ICON_GLYPH_SIZE[size].icon} />;
};

export default HabitIconGlyph;
