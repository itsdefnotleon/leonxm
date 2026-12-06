export const TRUCKHITS_STATION_ID = 1;
export const TRUCKHITS_RETURN_AT = "2026-11-29T10:00:00Z";
export const TRUCKHITS_SCHEDULE_SOURCE = "https://truckhits.lovable.app/schedule";
export const TRUCKHITS_TIME_ZONE = "Europe/Stockholm";

export function stationScheduleApi(stationId: number, configuredApi?: string | null) {
  return configuredApi || null;
}

export function isActiveScheduleEntry(stationId: number, title: string, start: Date, host?: string | null) {
  if (stationId !== TRUCKHITS_STATION_ID) return true;
  if (start.getTime() < Date.parse(TRUCKHITS_RETURN_AT)) return false;
  // The breakfast programme remains paused until an explicit return is confirmed.
  return !/truckhits\s*breakfast/i.test(title) || host === "AutoDJ";
}

// Confirmed published lineup, checked December 6, 2026. Source uses Stockholm time.
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: TRUCKHITS_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});

function stationHour(date: Date, hour: number) {
  const target = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), hour);
  let instant = target;
  for (let i = 0; i < 2; i++) {
    const parts = Object.fromEntries(clock.formatToParts(new Date(instant)).map((p) => [p.type, p.value]));
    const represented = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
    instant = target - (represented - instant);
  }
  return new Date(instant);
}

export function truckHitsScheduleForDay(date: Date) {
  const weekday = date.getUTCDay();
  const weekend = weekday === 0 || weekday === 6;
  const slots = [
    { from: 0, to: 5, title: "TruckHits All Night" },
    { from: 5, to: 10, title: weekend ? "TruckHits Weekend" : "TruckHits Breakfast" },
    { from: 10, to: 14, title: weekend ? "TruckHits Weekend" : "TruckHits at Work" },
    { from: 14, to: 18, title: weekend ? "TruckHits Weekend" : "TruckHits at Work" },
    { from: 18, to: 24, title: weekday === 5 ? "TruckHits Ultimate Party" : "TruckHits All Night" },
  ];
  return slots.map((slot) => ({
    key: `truckhits-${date.toISOString().slice(0, 10)}-${slot.from}`,
    title: slot.title, host: "AutoDJ",
    notice: !weekend && slot.from === 5 ? "Neuro-sama is on break · AutoDJ cover" : undefined,
    start: new Date(Math.max(+stationHour(date, slot.from), Date.parse(TRUCKHITS_RETURN_AT))),
    end: stationHour(date, slot.to),
  })).filter((slot) => slot.end > slot.start);
}

export function truckHitsScheduleWeek(days: Date[]) {
  const first = days[0];
  const last = days[days.length - 1];
  if (!first || !last) return [];
  const key = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  const wanted = new Set(days.map(key));
  const start = Date.UTC(first.getFullYear(), first.getMonth(), first.getDate() - 2);
  const end = Date.UTC(last.getFullYear(), last.getMonth(), last.getDate() + 2);
  const rows = [];
  for (let time = start; time <= end; time += 86400000) {
    rows.push(...truckHitsScheduleForDay(new Date(time)));
  }
  return rows.filter((row) => wanted.has(key(row.start)));
}