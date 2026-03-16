import { dayItems } from "./data";
import { DayCard } from "./DayCard";
import { TimelineSidebar } from "./TimelineSidebar";

export function DaysSection() {
  return (
    <section className="relative flex-1 bg-background-dark" id="challenge-start">
      <TimelineSidebar />

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-24 px-4 py-20 sm:px-8 lg:py-32">
        <div className="border-l-2 border-primary pl-4">
          <h3 className="mb-2 font-mono text-xl text-primary">THE 7 DAYS</h3>
          <p className="text-3xl font-bold">THE FILM STRIP CHALLENGE</p>
        </div>

        {dayItems.map((item, index) => (
          <DayCard
            key={`${item.day}-${item.label}`}
            item={item}
            isLast={index === dayItems.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
