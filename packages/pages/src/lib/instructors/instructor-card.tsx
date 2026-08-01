import React from 'react';
import { Box, Text } from '@inithium/ui';
import { useUserQuery } from '@inithium/store';
import type { Instructor } from '@inithium/types';
import { getFacultyDisplayName, getFacultyInitials, getFacultyRoleTitle } from './faculty.utils';

interface InstructorCardProps {
  instructor: Instructor;
  heightClass: string;
}

const getApiBaseUrl = (): string => {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env['VITE_API_ORIGIN'] ?? 'http://localhost:3000';
  }
  return 'http://localhost:3000';
};

const getAvatarUrl = (baseUrl: string, avatarSrc?: string): string | null =>
  avatarSrc ? `${baseUrl}/${avatarSrc.replace(/^\//, '')}` : null;

export const InstructorCard: React.FC<InstructorCardProps> = ({ instructor, heightClass }) => {
  const { data: linkedUser } = useUserQuery(instructor.user_id!, {
    skip: !instructor.user_id,
  });

  const displayName = getFacultyDisplayName(instructor, linkedUser);
  const title = getFacultyRoleTitle(instructor);
  const initials = getFacultyInitials(displayName);

  const imageUrl = getAvatarUrl(getApiBaseUrl(), linkedUser?.user_avatar?.src);
  const hasPhoto = Boolean(imageUrl);

  const bio = linkedUser?.bio || 'Biography information forthcoming.';

  return (
    <Box
      borderRadius="lg"
      overrideClassName={`relative overflow-hidden group select-none shadow-md border border-surface3-contrast/5 bg-surface4 ${heightClass} w-full`}
    >
      {hasPhoto ? (
        <img
          src={imageUrl!}
          alt={displayName}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <Box
          flex
          direction="col"
          justify="center"
          align="center"
          overrideClassName="absolute inset-0 w-full h-full bg-gradient-to-br from-primary/25 to-surface3-contrast/10 gap-1"
        >
          <Text variant="h2" overrideClassName="primary-font font-bold text-primary/70">
            {initials || '?'}
          </Text>
          <Text variant="caption" overrideClassName="text-[10px] uppercase tracking-wider opacity-50">
            Photo coming soon
          </Text>
        </Box>
      )}
      <Box
        flex
        direction="col"
        justify="end"
        padding="md"
        overrideClassName="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/40 to-transparent pt-12 pb-4 px-4 z-10 pointer-events-none transition-opacity duration-300 group-hover:opacity-0"
      >
        <Text variant="h5" overrideClassName="block primary-font font-bold text-white">
          {displayName}
        </Text>
        <br />
        <Text variant="body2" overrideClassName="block text-white/80 text-sm mt-1">
          {title}
        </Text>
      </Box>

      <Box
        flex
        direction="col"
        justify="center"
        align="center"
        padding="lg"
        overrideClassName="p-4 absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out z-20 overflow-y-auto"
      >
        <Text variant="h5" overrideClassName="block primary-font font-bold text-white text-center">
          {displayName}
        </Text>
        <br />
        <Text variant="subtitle2" overrideClassName="block text-primary font-medium text-center mb-4 uppercase tracking-wider text-xs mt-1">
          {title}
        </Text>
        <br />
        <Text variant="body" overrideClassName="text-white/90 text-sm text-center leading-relaxed max-w-prose">
          {bio}
        </Text>
      </Box>
    </Box>
  );
};