import React, { useState } from 'react';
import { Box, Text } from '@inithium/ui';
import { ChevronDown } from 'lucide-react';
import type { PolicyItem } from './policies.data';

export interface PolicyAccordionItemProps {
  item: PolicyItem;
  defaultOpen?: boolean;
}

export const PolicyAccordionItem: React.FC<PolicyAccordionItemProps> = ({ item, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Box overrideClassName="border-t border-surface3-contrast/10 first:border-t-0">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 py-3 text-left cursor-pointer select-none"
      >
        <Text variant="body" overrideClassName="font-semibold text-sm">
          {item.title}
        </Text>
        <ChevronDown
          size={16}
          className={`shrink-0 opacity-60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <Box flex direction="col" className="gap-2 pb-4">
          {item.content.map((paragraph, index) => (
            <Text key={index} variant="body2" overrideClassName="text-sm leading-relaxed opacity-80">
              {paragraph}
            </Text>
          ))}
        </Box>
      )}
    </Box>
  );
};
