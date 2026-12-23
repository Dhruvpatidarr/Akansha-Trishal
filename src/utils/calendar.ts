import { WEDDING_CONTENT } from '../config/wedding.ts';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function formatUtcTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Generates a Google Calendar "Add Event" URL for an all-day two-day event.
 * Per Google Calendar spec, the end date is exclusive: 20270125/20270127 covers 25 & 26 Jan 2027.
 */
export function buildGoogleCalendarUrl(): string {
  const { title, startDate, endDateExclusive, location, description } =
    WEDDING_CONTENT.calendar;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startDate}/${endDateExclusive}`,
    details: description,
    location,
    ctz: 'Asia/Kolkata',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates RFC 5545 compliant .ics content for an all-day two-day event.
 * Uses exclusive DTEND of 20270127 so both 25 and 26 January 2027 appear on guest calendars.
 */
export function buildIcsContent(): string {
  const { title, startDate, endDateExclusive, location, description, uid } =
    WEDDING_CONTENT.calendar;
  const stamp = formatUtcTimestamp(new Date());

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Patidar Family//Akansha & Trishal Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${startDate}`,
    `DTEND;VALUE=DATE:${endDateExclusive}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'TRANSP:TRANSPARENT',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

const pendingRevokes = new Map<string, number>();

export function downloadWeddingIcs(): void {
  const content = buildIcsContent();
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = WEDDING_CONTENT.calendar.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Release after giving desktop and mobile browsers time to initiate the download
  const timerId = window.setTimeout(() => {
    pendingRevokes.delete(url);
    URL.revokeObjectURL(url);
  }, 1500);
  pendingRevokes.set(url, timerId);
}
