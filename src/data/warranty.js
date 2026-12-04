export function getWarrantyStatus({ product, neverFitted, fitDate, today = new Date() }) {
  if (neverFitted || !["Overlay", "Underlay", "Liner"].includes(product)) {
    return "not-applicable";
  }

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fitDate);
  if (!match) return "invalid-date";

  const [, monthText, dayText, yearText] = match;
  const month = Number(monthText);
  const day = Number(dayText);
  const year = Number(yearText);
  const fitted = new Date(0);
  fitted.setUTCHours(0, 0, 0, 0);
  fitted.setUTCFullYear(year, month - 1, day);

  const current = new Date(0);
  current.setUTCHours(0, 0, 0, 0);
  current.setUTCFullYear(today.getFullYear(), today.getMonth(), today.getDate());

  if (
    year === 0 ||
    fitted.getUTCFullYear() !== year ||
    fitted.getUTCMonth() !== month - 1 ||
    fitted.getUTCDate() !== day ||
    fitted > current
  ) {
    return "invalid-date";
  }

  if (product === "Liner") return "not-applicable";

  const expiry = new Date(fitted);
  if (product === "Underlay") {
    expiry.setUTCDate(expiry.getUTCDate() + 60);
  } else {
    expiry.setUTCDate(1);
    expiry.setUTCMonth(expiry.getUTCMonth() + 7);
    const lastDay = new Date(expiry);
    lastDay.setUTCMonth(lastDay.getUTCMonth() + 1, 0);
    expiry.setUTCDate(Math.min(day, lastDay.getUTCDate()));
  }

  return current >= expiry ? "out-of-warranty" : "in-warranty";
}
