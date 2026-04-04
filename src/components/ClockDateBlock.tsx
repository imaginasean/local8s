import { useEffect, useState } from "react";

function formatNow(d: Date) {
  const time = d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const date = d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return { time, date };
}

export function ClockDateBlock() {
  const [tick, setTick] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setTick(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const { time, date } = formatNow(tick);

  return (
    <div className="clock-date-block">
      <div className="clock-date-block__time">{time}</div>
      <div className="clock-date-block__date">{date}</div>
    </div>
  );
}
