"use client";

import { Search, MapPin, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { DefaultButton } from "@/components/DefaultButton";

export function SearchBar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto pt-8 pb-10 px-4 animate-fade-in">
      <div
        className={`bg-white rounded-full deep-shadow cursor-pointer transition-all duration-300 ${
          isExpanded ? "rounded-3xl p-8" : "hover:shadow-lg"
        }`}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        {!isExpanded ? (
          <div className="flex items-center gap-4 py-4 px-8">
            <div className="flex-1 border-r border-gray-200 pr-4">
              <p className="text-sm font-semibold text-airbnb-charcoal">Anywhere</p>
            </div>
            <div className="flex-1 border-r border-gray-200 pr-4">
              <p className="text-sm font-semibold text-airbnb-charcoal">Any week</p>
            </div>
            <div className="flex-1 pr-4">
              <p className="text-sm text-airbnb-gray">Add guests</p>
            </div>
            <div className="bg-airbnb-coral rounded-full p-3">
              <Search className="w-5 h-5 text-white" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-fraunces font-bold text-airbnb-charcoal">
                Start your search
              </h2>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
                className="text-airbnb-gray hover:text-airbnb-charcoal"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-airbnb-charcoal flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </label>
                <input
                  type="text"
                  placeholder="Search destinations"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-airbnb-coral"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-airbnb-charcoal flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Check in / Check out
                </label>
                <input
                  type="text"
                  placeholder="Add dates"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-airbnb-coral"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-airbnb-charcoal flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Guests
                </label>
                <input
                  type="text"
                  placeholder="Add guests"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-airbnb-coral"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <DefaultButton
                variant="primary"
                className="px-8 flex items-center gap-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
              >
                <Search className="w-5 h-5" />
                Search
              </DefaultButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
