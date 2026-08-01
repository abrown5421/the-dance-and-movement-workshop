import React from 'react';
import { Box, Text } from '@inithium/ui';
import type { DanceClass } from '@inithium/types';
import { ClassCard } from './class-card';

export interface ClassGridProps {
  classes: readonly DanceClass[];
  emptyMessage?: string;
}

export const ClassGrid: React.FC<ClassGridProps> = ({
  classes,
  emptyMessage = 'No classes match your filters.',
}) => {
  if (classes.length === 0) {
    return (
      <Box padding="md" flex justify="center" align="center">
        <Text variant="body" color="surface">
          {emptyMessage}
        </Text>
      </Box>
    );
  }

  return (
    <Box overrideClassName="flex flex-row flex-wrap gap-4 w-full items-stretch justify-start">
      {classes.map((danceClass) => (
        <ClassCard key={danceClass._id} danceClass={danceClass} />
      ))}
    </Box>
  );
};
