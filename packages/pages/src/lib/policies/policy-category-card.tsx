import React from 'react';
import { Box, Text } from '@inithium/ui';
import { DynamicIcon } from 'lucide-react/dynamic';
import type { PolicyCategory } from './policies.data';
import { PolicyAccordionItem } from './policy-accordion-item';

export interface PolicyCategoryCardProps {
  category: PolicyCategory;
}

export const PolicyCategoryCard: React.FC<PolicyCategoryCardProps> = ({ category }) => (
  <Box
    padding="md"
    borderRadius="lg"
    overrideClassName="p-5 bg-surface4 shadow-md border border-surface3-contrast/5 w-full"
  >
    <Box flex direction="row" align="center" className="gap-2.5 pb-2">
      <Box
        flex
        justify="center"
        align="center"
        overrideClassName="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary"
      >
        <DynamicIcon name={category.icon as any} size={16} aria-hidden="true" />
      </Box>
      <Text variant="h5" overrideClassName="primary-font font-bold tracking-tight text-surface4-contrast">
        {category.title}
      </Text>
    </Box>

    <Box flex direction="col">
      {category.items.map((item) => (
        <PolicyAccordionItem key={item.key} item={item} />
      ))}
    </Box>
  </Box>
);
