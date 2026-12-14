'use client';

import {type ReactNode, type Ref, useState} from 'react';

import SearchField from '@/components/molecules/SearchField';
import CategoryChips from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/CategoryChips';
import SymbolGrid from '@/features/habits/components/HabitForm/HabitIconField/HabitIconPicker/SymbolGrid';
import type {HabitIcon, HabitIconType} from '@/features/habits/schemas/habit-icon.schema';
import {HABIT_ICON_GROUPS, habitIconKey, matchesSearch} from '@/features/habits/utils/habit-icon';

const ALL_FILTER = {id: 'all', label: 'All'};

// Icons open on every category at once. Emojis have no All filter and open on the
// category of the selected emoji, or the first.
const tabs = {
  icon: {
    search: 'Search icons',
    categories: 'Icon categories',
    noMatch: 'No icons match',
    hasAllFilter: true,
  },
  emoji: {
    search: 'Search emojis',
    categories: 'Emoji categories',
    noMatch: 'No emojis match',
    hasAllFilter: false,
  },
} satisfies Record<HabitIconType, unknown>;

// One tab of the icon picker. A search looks through every category; picking a category
// clears the search. children sits between the category chips and the grid.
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
  const tab = tabs[type];
  const groups = HABIT_ICON_GROUPS[type];
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(() =>
    tab.hasAllFilter ? ALL_FILTER.id : initialCategory(type, value)
  );
  const search = query.trim();

  const visibleGroups = groups
    .filter(({id}) => search !== '' || filter === ALL_FILTER.id || id === filter)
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
        options={tab.hasAllFilter ? [ALL_FILTER, ...groups] : groups}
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

const initialCategory = (type: HabitIconType, value: HabitIcon) => {
  const groups = HABIT_ICON_GROUPS[type];
  const key = habitIconKey(value);
  return (groups.find(({options}) => options.some((option) => option.key === key)) ?? groups[0])
    ?.id;
};

export default HabitIconCatalogue;
