// Formats a date for people in the UK and India: day first.
export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return '-';
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  // Negative years stay unpadded, so the sign never lands after the zeros.
  const shownYear = year >= 0 ? String(year).padStart(4, '0') : year;
  return `${day}/${month}/${shownYear}`;
}
