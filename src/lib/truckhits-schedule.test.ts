import { describe, expect, it } from "vitest";
import { isActiveScheduleEntry, truckHitsScheduleForDay, TRUCKHITS_RETURN_AT } from "./truckhits-schedule";

describe("confirmed TruckHits schedule", () => {
  it("starts at 11:00 CET on Sunday, November 29, 2026", () => {
    expect(TRUCKHITS_RETURN_AT).toBe("2026-11-29T10:00:00Z");
    expect(isActiveScheduleEntry(1, "Music", new Date("2026-11-29T09:59:59Z"))).toBe(false);
    expect(isActiveScheduleEntry(1, "Music", new Date("2026-11-29T10:00:00Z"))).toBe(true);
  });

  it("does not advertise TruckHits Breakfast with Neuro-sama while it is on break", () => {
    expect(isActiveScheduleEntry(1, "TruckHits Breakfast with Neuro-sama", new Date("2026-12-06T06:00:00Z"))).toBe(false);
    expect(isActiveScheduleEntry(1, "Music", new Date("2026-12-06T06:00:00Z"))).toBe(true);
    expect(isActiveScheduleEntry(2, "TruckHits Breakfast", new Date("2026-12-06T06:00:00Z"))).toBe(true);
  });

  it("lists confirmed weekday AutoDJ breakfast cover at 05:00–10:00 CET", () => {
    const rows = truckHitsScheduleForDay(new Date("2026-12-07T00:00:00Z"));
    const breakfast = rows.find((row) => row.title === "TruckHits Breakfast");
    expect(breakfast?.host).toBe("AutoDJ");
    expect(breakfast?.start.toISOString()).toBe("2026-12-07T04:00:00.000Z");
    expect(breakfast?.end.toISOString()).toBe("2026-12-07T09:00:00.000Z");
    expect(breakfast && isActiveScheduleEntry(1, breakfast.title, breakfast.start, breakfast.host)).toBe(true);
  });

  it("lists the official five Friday slots including the 18:00–00:00 CET party", () => {
    const rows = truckHitsScheduleForDay(new Date("2026-12-11T00:00:00Z"));
    expect(rows.map((row) => [row.title, row.start.getUTCHours(), row.end.getUTCHours()])).toEqual([
      ["TruckHits All Night", 23, 4], ["TruckHits Breakfast", 4, 9],
      ["TruckHits at Work", 9, 13], ["TruckHits at Work", 13, 17],
      ["TruckHits Ultimate Party", 17, 23],
    ]);
  });

  it("uses Weekend shows on Saturday and Sunday, without breakfast", () => {
    for (const day of ["2026-12-12", "2026-12-13"]) {
      const rows = truckHitsScheduleForDay(new Date(`${day}T00:00:00Z`));
      expect(rows.map((row) => row.title)).toEqual([
        "TruckHits All Night", "TruckHits Weekend", "TruckHits Weekend", "TruckHits Weekend", "TruckHits All Night",
      ]);
    }
  });

  it("clips the opening day to the confirmed 11:00 CET return", () => {
    const rows = truckHitsScheduleForDay(new Date("2026-11-29T00:00:00Z"));
    expect(rows[0]?.start.toISOString()).toBe("2026-11-29T10:00:00.000Z");
    expect(rows.map((row) => row.title)).toEqual(["TruckHits Weekend", "TruckHits Weekend", "TruckHits All Night"]);
  });

  it("converts Stockholm summer time rather than using a fixed CET offset", () => {
    const rows = truckHitsScheduleForDay(new Date("2027-06-07T00:00:00Z"));
    expect(rows[1]?.start.toISOString()).toBe("2027-06-07T03:00:00.000Z");
  });
});