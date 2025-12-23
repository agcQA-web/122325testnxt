"use client";

import { Menu, Globe, User } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-airbnb-coral font-fraunces font-bold text-2xl">
              airbnb
            </h1>
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-8">
            <button className="text-airbnb-charcoal font-medium hover:text-airbnb-coral transition-colors duration-200">
              Stays
            </button>
            <button className="text-airbnb-gray font-medium hover:text-airbnb-charcoal transition-colors duration-200">
              Experiences
            </button>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-airbnb-charcoal font-medium hover:text-airbnb-coral transition-colors duration-200">
              Airbnb your home
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
              <Globe className="w-5 h-5 text-airbnb-charcoal" />
            </button>
            <button className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 hover:shadow-md transition-shadow duration-200">
              <Menu className="w-4 h-4 text-airbnb-charcoal" />
              <div className="w-8 h-8 bg-airbnb-gray rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
