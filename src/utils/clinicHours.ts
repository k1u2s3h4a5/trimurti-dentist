export interface ClinicLiveStatus {
  isOpen: boolean;
  isSunday: boolean;
  statusHeadline: string;
  detailLine: string;
  todayHoursLabel: string;
  currentDayName: string;
  currentTimeFormatted: string;
  currentDateFormatted: string;
  todayIsoDate: string;
  activeSession: 'morning' | 'evening' | null;
  minutesNow: number;
}

const IST_TIMEZONE = 'Asia/Kolkata';

const MORNING_START = 10 * 60; // 10:00 AM
const MORNING_END = 13 * 60; // 1:00 PM
const EVENING_START = 18 * 60; // 6:00 PM
const EVENING_END = 21 * 60; // 9:00 PM

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function getIstParts(date: Date) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const lookup: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = part.value;
    }
  }

  const weekdayName = lookup.weekday || 'Monday';
  const dayIndex = WEEKDAYS.indexOf(weekdayName);
  const hourRaw = parseInt(lookup.hour || '0', 10);
  const hour24 = hourRaw === 24 ? 0 : hourRaw;
  const minute = parseInt(lookup.minute || '0', 10);
  const year = lookup.year || '2026';
  const month = lookup.month || '01';
  const day = lookup.day || '01';

  return {
    weekdayName,
    dayIndex: dayIndex === -1 ? 1 : dayIndex,
    hour24,
    minute,
    minutesNow: hour24 * 60 + minute,
    todayIsoDate: `${year}-${month}-${day}`,
  };
}

export function getClinicLiveStatus(now: Date = new Date()): ClinicLiveStatus {
  const { weekdayName, dayIndex, minutesNow, todayIsoDate } = getIstParts(now);

  const currentTimeFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  const currentDateFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(now);

  const isSunday = dayIndex === 0;
  const todayHoursLabel = isSunday
    ? 'Closed on Sunday'
    : '10:00 AM – 1:00 PM · 6:00 PM – 9:00 PM';

  if (isSunday) {
    return {
      isOpen: false,
      isSunday: true,
      statusHeadline: 'CLOSED NOW',
      detailLine: 'Opens Monday at 10:00 AM',
      todayHoursLabel,
      currentDayName: weekdayName,
      currentTimeFormatted,
      currentDateFormatted,
      todayIsoDate,
      activeSession: null,
      minutesNow,
    };
  }

  // Morning session: 10:00 AM – 1:00 PM
  if (minutesNow >= MORNING_START && minutesNow < MORNING_END) {
    return {
      isOpen: true,
      isSunday: false,
      statusHeadline: 'OPEN NOW',
      detailLine: 'Closes at 1:00 PM',
      todayHoursLabel,
      currentDayName: weekdayName,
      currentTimeFormatted,
      currentDateFormatted,
      todayIsoDate,
      activeSession: 'morning',
      minutesNow,
    };
  }

  // Evening session: 6:00 PM – 9:00 PM
  if (minutesNow >= EVENING_START && minutesNow < EVENING_END) {
    return {
      isOpen: true,
      isSunday: false,
      statusHeadline: 'OPEN NOW',
      detailLine: 'Closes at 9:00 PM',
      todayHoursLabel,
      currentDayName: weekdayName,
      currentTimeFormatted,
      currentDateFormatted,
      todayIsoDate,
      activeSession: 'evening',
      minutesNow,
    };
  }

  // Before morning opening (00:00 – 9:59 AM)
  if (minutesNow < MORNING_START) {
    return {
      isOpen: false,
      isSunday: false,
      statusHeadline: 'CLOSED NOW',
      detailLine: 'Opens today at 10:00 AM',
      todayHoursLabel,
      currentDayName: weekdayName,
      currentTimeFormatted,
      currentDateFormatted,
      todayIsoDate,
      activeSession: null,
      minutesNow,
    };
  }

  // Afternoon lunch break (1:00 PM – 5:59 PM)
  if (minutesNow >= MORNING_END && minutesNow < EVENING_START) {
    return {
      isOpen: false,
      isSunday: false,
      statusHeadline: 'CLOSED NOW',
      detailLine: 'Opens at 6:00 PM',
      todayHoursLabel,
      currentDayName: weekdayName,
      currentTimeFormatted,
      currentDateFormatted,
      todayIsoDate,
      activeSession: null,
      minutesNow,
    };
  }

  // After evening close (9:00 PM – 11:59 PM)
  const nextOpening =
    dayIndex === 6 ? 'Opens Monday at 10:00 AM' : 'Opens tomorrow at 10:00 AM';

  return {
    isOpen: false,
    isSunday: false,
    statusHeadline: 'CLOSED NOW',
    detailLine: nextOpening,
    todayHoursLabel,
    currentDayName: weekdayName,
    currentTimeFormatted,
    currentDateFormatted,
    todayIsoDate,
    activeSession: null,
    minutesNow,
  };
}

export function getTodayIstIso(): string {
  return getIstParts(new Date()).todayIsoDate;
}

export function isIsoDateSunday(isoDate: string): boolean {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [year, month, day] = isoDate.split('-').map(Number);
  // Use UTC noon to avoid local timezone offset shifting the calendar day.
  const d = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return d.getUTCDay() === 0;
}

export function formatIsoDateForMessage(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function getNextAvailableDateIso(): string {
  const todayIso = getTodayIstIso();
  if (!isIsoDateSunday(todayIso)) {
    return todayIso;
  }
  const [year, month, day] = todayIso.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + 1, 12, 0, 0));
  const y = next.getUTCFullYear();
  const m = String(next.getUTCMonth() + 1).padStart(2, '0');
  const d = String(next.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getSessionAvailabilityForDate(
  isoDate: string,
  now: Date = new Date()
): { morningPast: boolean; eveningPast: boolean } {
  const status = getClinicLiveStatus(now);
  if (isoDate !== status.todayIsoDate) {
    return { morningPast: false, eveningPast: false };
  }
  return {
    morningPast: status.minutesNow >= MORNING_END,
    eveningPast: status.minutesNow >= EVENING_END,
  };
}
