import { toZonedTime, format } from "date-fns-tz";

const TIMEZONE = "Africa/Tunis";
const UNLOCK_HOUR = 17;
const UNLOCK_MINUTE = 46;

export function getCurrentTunisTime(): Date {
    // DEV BYPASS: Simulate Feb 14th, 2026 at 6 PM
    // return toZonedTime(new Date("2026-02-14T18:00:00"), TIMEZONE);

    // PRODUCTION: Real Time
    return toZonedTime(new Date(), TIMEZONE);
}

export function isDayUnlocked(day: number): boolean {
    const now = getCurrentTunisTime();
    const currentYear = 2026; // Should this be dynamic? The prompt says Feb 1-14. Assuming 2026 based on metadata or 2025?
    // Metadata says 2026. User request says "May 3, 2025 (First Talk)".
    // Wait, if it's Feb 1-14, is it 2025 or 2026?
    // Current metadata time is 2026-02-01. So it is 2026.
    // Actually, the milestones say 2025. So this is likely for 2026 (a year later?) or the metadata time is simulated/future.
    // The user prompt says "Feb 1-14" without year, but milestones are in 2025.
    // "Sept 11, 2025 (Official Anniversary)".
    // So this Valentine's is Feb 2026.

    const targetDate = new Date(currentYear, 1, day, UNLOCK_HOUR, UNLOCK_MINUTE); // Month is 0-indexed, so 1 is Feb.
    const zonedTarget = toZonedTime(targetDate, TIMEZONE);

    // Simple comparison: is now >= targetUnlockTime?
    // We need to construct the target unlock time carefully in the timezone.

    // Let's rely on date string parsing to be safer with timezones.
    const targetIsoString = `${currentYear}-02-${day.toString().padStart(2, "0")}T${UNLOCK_HOUR}:${UNLOCK_MINUTE}:00`;
    const targetTime = toZonedTime(targetIsoString, TIMEZONE);

    // Debug log
    console.log(`Checking Day ${day}: Now=${format(now, "yyyy-MM-dd HH:mm")} Target=${format(targetTime, "yyyy-MM-dd HH:mm")} Unlocked=${now >= targetTime}`);

    return now >= targetTime;
}

export function getDaysUntilUnlock(day: number): string {
    // Return countdown or formatted string
    return "";
}
