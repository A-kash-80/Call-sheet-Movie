import { useState } from "react";

function getTimeParts(value) {
    if (!value) return { hour: "", minute: "", period: "" };

    // Call sheets store times as HH:mm, then display them in 12-hour format.
    const [hours, minutes] = value.split(":").map(Number);
    if (!Number.isInteger(hours) || !Number.isInteger(minutes)) {
        return { hour: "", minute: "", period: "" };
    }

    return {
        hour: String(hours % 12 || 12),
        minute: String(minutes).padStart(2, "0"),
        period: hours >= 12 ? "PM" : "AM",
    };
}

export default function TimePicker({
    value,
    onChange,
    label,
    required = false,
}) {
    const [timeParts, setTimeParts] = useState(() => getTimeParts(value));

    function updateTime(part, nextValue) {
        const updatedParts = { ...timeParts, [part]: nextValue };
        setTimeParts(updatedParts);

        if (
            !updatedParts.hour ||
            !updatedParts.minute ||
            !updatedParts.period
        ) {
            onChange("");
            return;
        }

        let hours = Number(updatedParts.hour) % 12;
        if (updatedParts.period === "PM") hours += 12;
        onChange(`${String(hours).padStart(2, "0")}:${updatedParts.minute}`);
    }

    return (
        <div className="time-picker" role="group" aria-label={label}>
            <select
                className="form-select time-picker-select"
                aria-label={`${label} hour`}
                value={timeParts.hour}
                onChange={(event) => updateTime("hour", event.target.value)}
                required={required}
            >
                <option value="">HH</option>
                {Array.from({ length: 12 }, (_, index) =>
                    String(index + 1),
                ).map((hour) => (
                    <option key={hour} value={hour}>
                        {hour}
                    </option>
                ))}
            </select>
            <span className="time-picker-separator" aria-hidden="true">
                :
            </span>
            <select
                className="form-select time-picker-select time-picker-minute"
                aria-label={`${label} minute`}
                value={timeParts.minute}
                onChange={(event) => updateTime("minute", event.target.value)}
                required={required}
            >
                <option value="">MM</option>
                {Array.from({ length: 60 }, (_, index) =>
                    String(index).padStart(2, "0"),
                ).map((minute) => (
                    <option key={minute} value={minute}>
                        {minute}
                    </option>
                ))}
            </select>
            <select
                className="form-select time-picker-select time-picker-period"
                aria-label={`${label} AM or PM`}
                value={timeParts.period}
                onChange={(event) => updateTime("period", event.target.value)}
                required={required}
            >
                <option value="">AM/PM</option>
                <option value="AM">AM</option>
                <option value="PM">PM</option>
            </select>
        </div>
    );
}
