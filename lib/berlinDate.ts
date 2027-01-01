const berlinDateFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Calendar date in Germany as YYYY-MM-DD, independent of the server time zone. */
export function getBerlinDateValue(date = new Date()) {
  return berlinDateFormat.format(date);
}
