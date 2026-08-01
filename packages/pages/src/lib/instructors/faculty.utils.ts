import type { Instructor } from '@inithium/types';

export const getFacultyDisplayName = (
  instructor: Instructor,
  linkedUser?: { first_name: string; last_name: string } | null
): string =>
  linkedUser ? `${linkedUser.first_name} ${linkedUser.last_name}` : `${instructor.firstName} ${instructor.lastName}`;

export const getFacultyRoleTitle = (instructor: Instructor): string =>
  instructor.position1 || instructor.position2 || instructor.position3 ||
  (instructor.isInstructor ? 'Faculty' : 'Staff');

export const getFacultyInitials = (displayName: string): string =>
  displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
