"use client";

import { CaretDown } from "phosphor-react";
import { FeatureCard } from "./FeatureCard";
import { features } from "@/libs/data";

const FeatureGrid = () => {
  return (
    <section className="w-full mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Generate
        </h2>
        <button className="text-sm flex gap-1 text-blue-600 dark:text-blue-400 hover:underline">
          Show all <CaretDown size={16} weight="bold" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} onClick={() => alert(f.title)} />
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
