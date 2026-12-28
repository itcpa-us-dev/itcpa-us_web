/**
 * The yearly date that comes up soonest, and whole days until it (0 on the day itself).
 * shortcut: uses the listed dates, not weekend/holiday shifts; add those if the countdown must match the IRS calendar.
 */
export const nextDeadline = <T extends { month: number; day: number }>(items: T[], now = new Date()) => {
	// Calendar dates compared in UTC, so a daylight-saving change can't shift the count
	const year = now.getFullYear();
	const today = Date.UTC(year, now.getMonth(), now.getDate());
	return items
		.map((item) => {
			const thisYear = Date.UTC(year, item.month - 1, item.day);
			const due = thisYear < today ? Date.UTC(year + 1, item.month - 1, item.day) : thisYear;
			return { item, days: (due - today) / 86_400_000 };
		})
		.reduce((soonest, d) => (d.days < soonest.days ? d : soonest));
};
