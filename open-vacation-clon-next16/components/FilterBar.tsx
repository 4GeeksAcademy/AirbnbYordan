"use client";

import { useState } from "react";
import {
  BeachUmbrellaIcon,
  MansionIcon,
  TrendingFireIcon,
} from "@/components/icons/AirbnbIcons";

type FilterBarProps = {
  onSelectCategory?: (category: string) => void;
};

const categories = [
  { label: "Playa", Icon: BeachUmbrellaIcon },
  { label: "Mansiones", Icon: MansionIcon },
  { label: "Tendencias", Icon: TrendingFireIcon },
  { label: "Cabañas", Icon: BeachUmbrellaIcon },
  { label: "Vista al mar", Icon: BeachUmbrellaIcon },
  { label: "Diseño", Icon: MansionIcon },
];

export const FilterBar = ({ onSelectCategory }: FilterBarProps) => {
  const [activeCategory, setActiveCategory] = useState("Playa");

  const handleCategory = (category: string) => {
    setActiveCategory(category);
    onSelectCategory?.(category);
  };

  return (
    <div className="flex w-full gap-6 overflow-x-auto border-y border-gray-200 bg-white px-4 py-3 md:px-8">
      {categories.map(({ label, Icon }) => {
        const isActive = label === activeCategory;
        return (
          <button
            key={label}
            onClick={() => handleCategory(label)}
            className={`flex min-w-fit flex-col items-center gap-2 border-b-2 pb-2 text-xs font-medium transition ${isActive ? "border-zinc-900 text-zinc-900" : "border-transparent text-gray-500 hover:text-zinc-800"}`}
            type="button"
          >
            <Icon className="h-5 w-5" />
            {label}
          </button>
        );
      })}
    </div>
  );
};
