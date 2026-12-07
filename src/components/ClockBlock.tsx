import { memo, useEffect, useState } from "react";
import { dateFormatter, timeFormatter } from "../utils/parseAmount";

interface ClockSnapshot {
  time: string;
  date: string;
}

function getClockSnapshot(): ClockSnapshot {
  const now = new Date();
  return {
    time: timeFormatter.format(now),
    date: dateFormatter.format(now)
  };
}

export const ClockBlock = memo(function ClockBlock() {
  const [snapshot, setSnapshot] = useState<ClockSnapshot>(getClockSnapshot);

  useEffect(() => {
    let timerId = 0;

    const syncAndSchedule = () => {
      const next = getClockSnapshot();
      setSnapshot((prev) =>
        prev.time === next.time && prev.date === next.date ? prev : next
      );

      const now = new Date();
      const msUntilNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
      timerId = window.setTimeout(syncAndSchedule, msUntilNextMinute);
    };

    syncAndSchedule();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        window.clearTimeout(timerId);
        syncAndSchedule();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div className="time-block" aria-label="当前日期和时间">
      <div className="clock" id="clock">
        {snapshot.time}
      </div>
      <div className="date" id="date">
        {snapshot.date}
      </div>
    </div>
  );
});
