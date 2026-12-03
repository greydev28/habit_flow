import Calendar from "../components/dashboard/Calendar";

export default function CalendarPage() {
  return (
    <main className="min-h-screen bg-[#f9f8ff] p-6 dark:bg-slate-950 sm:p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-2xl font-extrabold dark:text-white">
          Calendar
        </h1>

        <p className="mb-6 text-sm text-slate-500">
          Keep track of your daily habit schedule.
        </p>

        <div className="max-w-xl">
          <Calendar />
        </div>
      </div>
    </main>
  );
}