import ToggleTheme from "@/components/ToggleTheme";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="w-full max-w-2xl p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">My Assignment UI</h1>
          <ToggleTheme />
        </header>

        <section className="rounded-2xl shadow p-6 bg-gray-100 dark:bg-gray-800">
          <p className="text-lg">first implementation 🚀</p>
        </section>
      </div>
    </main>
  );
}
