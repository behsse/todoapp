import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const DAYS_HEADER = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const Calendar = ({ selectedDate, onDateSelect }: CalendarProps) => {
  const [viewDate, setViewDate] = useState(
    new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const calendarDays: { day: number; current: boolean; date: Date }[] = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    calendarDays.push({ day, current: false, date: new Date(year, month - 1, day) });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({ day, current: true, date: new Date(year, month, day) });
  }

  const remaining = 7 - (calendarDays.length % 7);
  if (remaining < 7) {
    for (let day = 1; day <= remaining; day++) {
      calendarDays.push({ day, current: false, date: new Date(year, month + 1, day) });
    }
  }

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const monthLabel = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="border border-gray-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1 cursor-pointer">
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <span className="font-semibold text-lg">{monthLabel}</span>
        <button onClick={nextMonth} className="p-1 cursor-pointer">
          <ChevronRight size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {DAYS_HEADER.map((d) => (
          <div key={d} className="font-semibold text-gray-500 py-1">
            {d}
          </div>
        ))}

        {calendarDays.map((item, i) => (
          <button
            key={i}
            onClick={() => {
              onDateSelect(item.date);
              if (!item.current) setViewDate(new Date(item.date.getFullYear(), item.date.getMonth(), 1));
            }}
            className={`py-2 rounded-md text-sm cursor-pointer transition-colors ${
              isSameDay(item.date, selectedDate)
                ? "bg-purple text-white font-bold"
                : item.current
                  ? "text-gray-800 hover:bg-purple/10"
                  : "text-gray-300"
            }`}
          >
            {item.day}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
