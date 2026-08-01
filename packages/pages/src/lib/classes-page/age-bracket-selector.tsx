import React from 'react';
import { Select } from '@inithium/ui';
import { AGE_BRACKETS } from './classes.taxonomy';

export interface AgeBracketSelectorProps {
  activeKey: string | null;
  counts: Record<string, number>;
  onSelect: (key: string | null) => void;
}

export const AgeBracketSelector: React.FC<AgeBracketSelectorProps> = ({ activeKey, counts, onSelect }) => (
  <Select
    label="Age Group"
    size="sm"
    fullWidth
    value={activeKey ?? ''}
    onChange={(e) => onSelect(e.target.value || null)}
    options={[
      { value: '', label: 'All Ages' },
      ...AGE_BRACKETS.map((bracket) => ({
        value: bracket.key,
        label: counts[bracket.key] !== undefined ? `${bracket.label} (${counts[bracket.key]})` : bracket.label,
      })),
    ]}
  />
);
