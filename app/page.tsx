import HeroSlider from "@/components/HeroSlider";
import Navbar from "@/components/Navbar";
import FeatureGrid from "@/components/FeatureGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Navbar />
      <section className="p-6 pt-20">
   <HeroSlider/>
   <FeatureGrid/>
      </section>
    </main>
  );
}
