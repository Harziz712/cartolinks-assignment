import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Navbar />
      <section className="p-6">
        <h1 className="text-2xl font-bold">Hello 👋</h1>
      </section>
    </main>
  );
}
