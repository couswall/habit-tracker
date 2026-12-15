'use client';

import {type ReactNode, type Ref, useState} from 'react';

import SearchField from '@/components/molecules/SearchField';
import CategoryChips from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/CategoryChips';
import SymbolGrid from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/SymbolGrid';
import {HABIT_ICON_GROUPS} from '@/features/habits/constants/habit-icon.groups';
import {ALL_ICONS_FILTER, HABIT_ICON_TAB} from '@/features/habits/constants/habit-icon.picker';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';
import {matchesSearch} from '@/features/habits/utils/habit-icon';
import {initialIconCategory} from '@/features/habits/utils/habit-icon-lookup';

const HabitIconCatalogue = ({
  type,
  value,
  onChange,
  inputRef,
  children,
}: {
  type: HabitIconType;
  value: HabitIcon;
  onChange: (icon: HabitIcon) => void;
  inputRef: Ref<HTMLInputElement>;
  children?: ReactNode;
}) => {
  const tab = HABIT_ICON_TAB[type];
  const groups = HABIT_ICON_GROUPS[type];
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(() =>
    tab.hasAllFilter ? ALL_ICONS_FILTER.id : initialIconCategory(type, value)
  );
  const search = query.trim();

  const visibleGroups = groups
    .filter(({id}) => search !== '' || filter === ALL_ICONS_FILTER.id || id === filter)
    .map((group) => ({
      ...group,
      options: group.options.filter(({keywords}) => matchesSearch(search, keywords)),
    }));

  return (
    <>
      <SearchField
        label={tab.search}
        value={query}
        onChange={setQuery}
        className="sm:py-1.5 sm:text-xs"
      />
      <CategoryChips
        label={tab.categories}
        options={tab.hasAllFilter ? [ALL_ICONS_FILTER, ...groups] : groups}
        value={search ? undefined : filter}
        onChange={(id) => {
          setFilter(id);
          setQuery('');
        }}
      />
      {children}
      <SymbolGrid
        groups={visibleGroups}
        value={value}
        onChange={onChange}
        inputRef={inputRef}
        emptyMessage={`${tab.noMatch} "${search}".`}
      />
    </>
  );
};

export default HabitIconCatalogue;
