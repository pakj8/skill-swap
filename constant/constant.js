export function formatDate(d) {
  if (!d) return "Date not set";

  // Handle Unix timestamp in milliseconds (e.g. "1777550340000")
  const date = new Date(Number(d));

  if (isNaN(date.getTime())) return "Date not set";

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const month = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  let hours = date.getHours();
  const mins = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${month} ${day}, ${year} · ${hours}:${mins} ${ampm}`;
}
