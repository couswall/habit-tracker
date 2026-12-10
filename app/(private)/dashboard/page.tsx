'use client';

import {localHabitRepository} from '@/features/habits/infrastructure/habit.local.repository';
import HabitsDashboard from '@/features/habits/presentation/components/HabitsDashboard';

const DashboardPage = () => {
  return <HabitsDashboard repository={localHabitRepository} />;
};

export default DashboardPage;
