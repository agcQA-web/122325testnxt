"use client";

import { FilterCategory } from "@/types/property";
import { useState, useEffect } from "react";
import { SlidersHorizontal } from "lucide-react";

const categories: FilterCategory[] = [
  "All",
  "Beachfront",
  "Cabins",
  "Trending",
  "Amazing Views",
  "Caves",
  "Lakefront",
  "Mansions",
  "Countryside",
  "Tiny Homes",
  "Islands",
  "Treehouses"
];

interface FilterChipsProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
}

export function FilterChips({ activeFilter, onFilterChange }: FilterChipsProps) {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full border-b border-gray-200 bg-airbnb-cream sticky top-[72px] z-40 transition-all duration-300 ${
        isSticky ? "shadow-md py-3" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4">
          {isSticky && (
            <button className="flex-shrink-0 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors duration-200">
              <SlidersHorizontal className="w-4 h-4 text-airbnb-charcoal" />
              <span className="text-sm font-medium text-airbnb-charcoal">Filters</span>
            </button>
          )}
          <div className="flex gap-12 overflow-x-auto scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => onFilterChange(category)}
                style={{ animationDelay: `${index * 60}ms` }}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-[15px] font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? "bg-airbnb-charcoal text-white shadow-md"
                    : "text-airbnb-gray hover:bg-gray-100 hover:text-airbnb-charcoal"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
