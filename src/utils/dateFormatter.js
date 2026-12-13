export function formatDate(
    value,
    options = {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    },
) {
    if (!value) return "Date not set";
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime())
        ? value
        : new Intl.DateTimeFormat("en-US", options).format(date);
}

export function formatTime(value) {
    if (!value) return "—";

    const match = value.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
    if (!match) return value;

    let hours = Number(match[1]);
    const minutes = match[2];
    let period = match[3]?.toUpperCase();

    if (period) {
        hours = hours % 12;
        if (period === "PM") hours += 12;
    } else {
        if (hours > 23 || minutes > "59") return value;
        period = hours >= 12 ? "PM" : "AM";
    }

    return `${hours % 12 || 12}:${minutes} ${period}`;
}
