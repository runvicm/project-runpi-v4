interface EventData {
  title: string;
  description?: string;
  location?: string;
  start_date: string; // Always present, e.g., "2027-01-09"
  end_date: string; // Always present, e.g., "2027-01-15"
  time?: string; // e.g., "10am - 11pm"
}

function parse12HourTime(timeStr: string): string | null {
  const match = timeStr.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = match[2] || '00';
  const period = match[3].toLowerCase();

  if (period === 'pm' && hours !== 12) hours += 12;
  if (period === 'am' && hours === 12) hours = 0;

  return `${String(hours).padStart(2, '0')}${minutes}00`;
}

export function createCalendarLink(event: EventData) {
  const startDateClean = event.start_date.replace(/-/g, '');
  const endDateClean = event.end_date.replace(/-/g, '');

  const [startPart, endPart] = (event.time || '').split(/[-–]/);
  const startTime = startPart ? parse12HourTime(startPart) : null;
  const endTime = endPart ? parse12HourTime(endPart) : null;

  const eventLines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
  ];

  if (startTime && endTime) {
    eventLines.push(`DTSTART;TZID=Asia/Manila:${startDateClean}T${startTime}`);
    eventLines.push(`DTEND;TZID=Asia/Manila:${startDateClean}T${endTime}`);

    // Repeats every day at the same time from start_date through end_date
    if (endDateClean !== startDateClean) {
      eventLines.push(`RRULE:FREQ=DAILY;UNTIL=${endDateClean}T235959`);
    }
  } else {
    // Fallback if an event ever has no `time` string (blocks all days inclusively)
    const [year, month, day] = event.end_date.split('-').map(Number);
    const exclusiveEnd = new Date(Date.UTC(year, month - 1, day + 1))
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, '');

    eventLines.push(`DTSTART;VALUE=DATE:${startDateClean}`);
    eventLines.push(`DTEND;VALUE=DATE:${exclusiveEnd}`);
  }

  eventLines.push(
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${(event.description || '').replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location || ''}`,
    'END:VEVENT',
    'END:VCALENDAR'
  );

  return `data:text/calendar;charset=utf8,${encodeURIComponent(eventLines.join('\r\n'))}`;
}
