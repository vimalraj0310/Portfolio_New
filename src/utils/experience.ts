import { profile } from '@/data/profile'

export interface Duration {
  years: number
  months: number
  totalMonths: number
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, (month ?? 1) - 1, day ?? 1)
}

/** Whole months elapsed between two dates (never negative). */
export function durationBetween(startIso: string, end: Date): Duration {
  const start = parseIsoDate(startIso)
  let totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
  if (end.getDate() < start.getDate()) totalMonths -= 1
  totalMonths = Math.max(0, totalMonths)
  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12, totalMonths }
}

/** "3+ years", "3 years", "8 months". */
export function formatExperience({ years, months }: Duration): string {
  if (years < 1) return `${Math.max(1, months)} month${months === 1 ? '' : 's'}`
  if (months === 0) return `${years} year${years === 1 ? '' : 's'}`
  return `${years}+ years`
}

/** "3 yrs 3 mos". */
export function formatDurationShort({ years, months }: Duration): string {
  const parts: string[] = []
  if (years > 0) parts.push(`${years} yr${years === 1 ? '' : 's'}`)
  if (months > 0 || years === 0) parts.push(`${months} mo${months === 1 ? '' : 's'}`)
  return parts.join(' ')
}

/** "Sep 2023". */
export function formatMonthYear(iso: string): string {
  const date = parseIsoDate(iso)
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

/** Evaluated once when the bundle loads, so it is always current for the visitor. */
const now = new Date()

export const careerDuration = durationBetween(profile.careerStart, now)

/** e.g. "3+ years" */
export const experienceLabel = formatExperience(careerDuration)

/** e.g. "3+ Years" */
export const experienceLabelTitle = experienceLabel.replace(/\b\w/g, (char) => char.toUpperCase())

export const currentYear = now.getFullYear()

export function roleDuration(startIso: string, endIso: string | null): Duration {
  return durationBetween(startIso, endIso ? parseIsoDate(endIso) : now)
}
