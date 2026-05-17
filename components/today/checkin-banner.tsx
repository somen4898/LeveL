interface Props {
  checkedInToday: boolean;
  currentDay: number;
}

export function CheckinBanner({ checkedInToday, currentDay }: Props) {
  return (
    <a
      href="/check-in"
      className={`flex items-center gap-3 p-4 mb-4 rounded-[10px] text-[13px] font-medium no-underline transition-colors ${
        checkedInToday
          ? "bg-[#eef3ef] border border-[#c3d4c5] text-moss"
          : "bg-[#fdf0e4] border border-ember-l text-ember-d hover:bg-[#f9e0cc]"
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${checkedInToday ? "bg-moss" : "bg-ember"}`} />
      {checkedInToday ? "Checked in today" : "Daily check-in"}
      <span className="ml-auto font-[var(--font-tactical)] text-[10px] tracking-[0.14em] uppercase">
        DAY {currentDay}
      </span>
    </a>
  );
}
