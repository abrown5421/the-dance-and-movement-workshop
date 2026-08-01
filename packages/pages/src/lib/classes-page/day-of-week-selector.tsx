import React from 'react';
import { Select } from '@inithium/ui';
import { WEEK_DAYS, WeekDay } from './classes.taxonomy';

export interface DayOfWeekSelectorProps {
  activeDay: WeekDay | null;
  counts: Record<WeekDay, number>;
  onSelect: (day: WeekDay | null) => void;
}

export const DayOfWeekSelector: React.FC<DayOfWeekSelectorProps> = ({ activeDay, counts, onSelect }) => (
  <Select
    label="Day of Week"
    size="sm"
    fullWidth
    value={activeDay ?? ''}
    onChange={(e) => onSelect((e.target.value || null) as WeekDay | null)}
    options={[
      { value: '', label: 'All Days' },
      ...WEEK_DAYS.map((day) => ({
        value: day,
        label: counts[day] !== undefined ? `${day} (${counts[day]})` : day,
      })),
    ]}
  />
);
