import type { DanceClass } from '@inithium/types';

export interface AgeBracket {
  key: string;
  label: string;
  test: (danceClass: DanceClass) => boolean;
}

export type WeekDay = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export const WEEK_DAYS: readonly WeekDay[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const DAY_ABBREVIATIONS: Record<WeekDay, readonly string[]> = {
  Monday: ['mon'],
  Tuesday: ['tue', 'tues'],
  Wednesday: ['wed'],
  Thursday: ['thu', 'thur', 'thurs'],
  Friday: ['fri'],
  Saturday: ['sat'],
  Sunday: ['sun'],
};

const classSearchText = (danceClass: DanceClass): string =>
  [
    danceClass.name,
    danceClass.category1,
    danceClass.category2,
    danceClass.category3,
    danceClass.min_age,
    danceClass.max_age,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

const AGE_DURATION_PATTERN = /^P(\d+)Y(\d{1,2})M$/i;

const parseAgeYears = (raw?: string): number | null => {
  if (!raw) return null;
  const match = raw.trim().match(AGE_DURATION_PATTERN);
  if (!match) return null;

  const years = Number(match[1]);
  const months = Number(match[2]);
  return years + months / 12;
};

const isTeenOrAdultClass = (danceClass: DanceClass): boolean =>
  /\bteen\b|\badult\b/.test(classSearchText(danceClass));

const youngestAge = (danceClass: DanceClass): number | null =>
  parseAgeYears(danceClass.min_age) ?? parseAgeYears(danceClass.max_age);

const inAgeRange = (min: number, max: number | null) => (danceClass: DanceClass): boolean => {
  if (isTeenOrAdultClass(danceClass)) return false;
  const age = youngestAge(danceClass);
  if (age === null) return false;
  return age >= min && (max === null || age < max);
};

export const AGE_BRACKETS: readonly AgeBracket[] = [
  { key: '2.5-4', label: '2 1/2 - 4', test: inAgeRange(2.5, 4) },
  { key: '4-6', label: '4 - 6', test: inAgeRange(4, 7) },
  { key: '7-10', label: '7 - 10', test: inAgeRange(7, 11) },
  { key: '11+', label: '11+', test: inAgeRange(11, null) },
  { key: 'teen-adult', label: 'Teen/Adult', test: isTeenOrAdultClass },
];

export const bracketsForClass = (danceClass: DanceClass): readonly AgeBracket[] =>
  AGE_BRACKETS.filter((bracket) => bracket.test(danceClass));

export const filterByAgeBracket = (
  classes: readonly DanceClass[],
  bracketKey: string | null
): readonly DanceClass[] => {
  if (bracketKey === null) return classes;
  const bracket = AGE_BRACKETS.find((b) => b.key === bracketKey);
  return bracket ? classes.filter(bracket.test) : classes;
};

export const countByAgeBracket = (classes: readonly DanceClass[]): Record<string, number> =>
  AGE_BRACKETS.reduce(
    (counts, bracket) => ({ ...counts, [bracket.key]: classes.filter(bracket.test).length }),
    {} as Record<string, number>
  );

export const classMeetsOnDay = (danceClass: DanceClass, day: WeekDay): boolean => {
  const tokens = danceClass.days
    .toLowerCase()
    .split(/[,/&]/)
    .map((token) => token.trim())
    .filter(Boolean);
  return DAY_ABBREVIATIONS[day].some((abbr) => tokens.some((token) => token.startsWith(abbr)));
};

export const filterByDay = (
  classes: readonly DanceClass[],
  day: WeekDay | null
): readonly DanceClass[] => (day === null ? classes : classes.filter((danceClass) => classMeetsOnDay(danceClass, day)));

export const countByDay = (classes: readonly DanceClass[]): Record<WeekDay, number> =>
  WEEK_DAYS.reduce(
    (counts, day) => ({ ...counts, [day]: classes.filter((danceClass) => classMeetsOnDay(danceClass, day)).length }),
    {} as Record<WeekDay, number>
  );
