interface DateNavProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const DAYS = ["Sun", "Mon", "Tues", "Wed", "Thur", "Frid", "Sat"];

const getDays = () => {
  const today = new Date();
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });
};

const DateNav = ({ selectedDate, onDateSelect }: DateNavProps) => {
  const days = getDays();

  return (
    <div className="flex justify-between">
      {days.map((date, i) => (
        <button
          key={i}
          onClick={() => onDateSelect(date)}
          className={`flex flex-col items-center justify-center w-14 aspect-square rounded-md cursor-pointer transition-colors ${
            selectedDate.toDateString() === date.toDateString()
              ? "bg-purple text-white"
              : "bg-purple/20 text-black"
          }`}
        >
          <span className="text-[16px] font-bold">
            {date.getDate().toString().padStart(2, "0")}
          </span>
          <span className="text-[14px]">{DAYS[date.getDay()]}</span>
        </button>
      ))}
    </div>
  );
};

export default DateNav;
