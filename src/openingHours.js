export const OPENING_HOURS = [
  { label: 'Pon–Czw', weekdays: [1, 2, 3, 4], opensAt: 12 * 60, closesAt: 22 * 60 },
  { label: 'Pt–Sob', weekdays: [5, 6], opensAt: 12 * 60, closesAt: 24 * 60 },
  { label: 'Niedziela', weekdays: [0], opensAt: 12 * 60, closesAt: 21 * 60 },
];

export const RESERVATION_STEP = 15;
const RESERVATION_LEAD = 45;

const warsawDateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

const reservationDateLabel = new Intl.DateTimeFormat('pl-PL', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

function getWarsawDateTime(instant) {
  const { year, month, day, hour, minute, second } = Object.fromEntries(
    warsawDateTime.formatToParts(instant).map(({ type, value }) => [type, value]),
  );

  return {
    date: `${year}-${month}-${day}`,
    minutes: Number(hour) * 60 + Number(minute) + Number(second) / 60 + instant.getUTCMilliseconds() / 60000,
  };
}

function parseCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  // UTC is used only for calendar arithmetic. Form dates represent Warsaw civil days.
  const date = new Date(`${value}T00:00:00Z`);
  const isValid = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  return isValid ? date : null;
}

export function formatClock(minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour}:${minute}`;
}

export function parseClock(value) {
  if (!/^\d{2}:\d{2}$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : null;
}

export function formatReservationDate(value) {
  const date = parseCalendarDate(value);
  return date ? reservationDateLabel.format(date) : '';
}

export function getReservationDateRange(now = new Date()) {
  const { date: min } = getWarsawDateTime(now);
  const max = parseCalendarDate(min);
  const day = max.getUTCDate();
  max.setUTCMonth(max.getUTCMonth() + 7, 0);
  max.setUTCDate(Math.min(day, max.getUTCDate()));
  return { min, max: max.toISOString().slice(0, 10) };
}

export function getReservationWindow(value, now = new Date()) {
  const date = parseCalendarDate(value);
  if (!date) return null;

  const lead = getWarsawDateTime(new Date(now.getTime() + RESERVATION_LEAD * 60000));
  if (value < lead.date) return null;

  const weekday = date.getUTCDay();
  const { opensAt, closesAt } = OPENING_HOURS.find(({ weekdays }) => weekdays.includes(weekday));
  const nextSlot = Math.ceil(lead.minutes / RESERVATION_STEP) * RESERVATION_STEP;
  const min = value === lead.date ? Math.max(opensAt, nextSlot) : opensAt;
  const max = closesAt - RESERVATION_STEP;
  return min <= max ? { min, max } : null;
}
