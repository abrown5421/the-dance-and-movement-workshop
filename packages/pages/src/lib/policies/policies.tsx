import React from 'react';
import { Box, Text } from '@inithium/ui';
import { STUDIO_POLICIES } from './policies.data';
import { PolicyCategoryCard } from './policy-category-card';

const PoliciesPage: React.FC = () => (
  <Box color="surface" padding="xl" fullWidth className="min-h-screen">
    <Box flex direction="col" className="gap-1 mb-6">
      <Text variant="h2" overrideClassName="primary-font font-bold tracking-tight">
        Studio Policies
      </Text>
      <Text variant="subtitle1" color="surface3-contrast" overrideClassName="opacity-70">
        Tuition, our liability waiver, media release, and medical emergency information for studio families.
      </Text>
    </Box>

    <Box overrideClassName="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
      {STUDIO_POLICIES.map((category) => (
        <PolicyCategoryCard key={category.key} category={category} />
      ))}
    </Box>
  </Box>
);

export default PoliciesPage;
