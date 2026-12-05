// Omitting timeZone uses the viewer's device setting, including daylight saving
// at the event's date. Keep the original instant unchanged when formatting it.
export function formatEventTime(startsAt: string, timeZone?: string) {
  const instant = new Date(startsAt);
  const clock = new Intl.DateTimeFormat('en-AU', {
    timeZone, hour: 'numeric', minute: '2-digit', hour12: true, timeZoneName: 'long',
  });
  const parts = clock.formatToParts(instant);
  return {
    date: new Intl.DateTimeFormat('en-AU', { timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(instant),
    time: parts.filter(part => part.type !== 'timeZoneName').map(part => part.value).join('').trim(),
    zone: parts.find(part => part.type === 'timeZoneName')?.value ?? clock.resolvedOptions().timeZone,
    timeZone: clock.resolvedOptions().timeZone,
  };
}
