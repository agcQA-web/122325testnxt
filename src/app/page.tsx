"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Header } from "@/components/header";
import { SearchBar } from "@/components/search-bar";
import { FilterChips } from "@/components/filter-chips";
import { PropertyGrid } from "@/components/property-grid";
import { MapToggle } from "@/components/map-toggle";
import { PropertyDrawer } from "@/components/property-drawer";
import { PropertyGridSkeleton } from "@/components/property-skeleton";
import { mockProperties } from "@/data/mock-properties";
import { FilterCategory, Property } from "@/types/property";

export default function Page() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>(mockProperties);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeFilter === "All") {
      setDisplayedProperties(mockProperties);
    } else {
      const filtered = mockProperties.filter(
        (property) => property.category === activeFilter
      );
      setDisplayedProperties(filtered);
    }
    setPage(1);
  }, [activeFilter]);

  const loadMoreProperties = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      const newProperties = mockProperties.map((prop, idx) => ({
        ...prop,
        id: `${prop.id}-page${page}`,
      }));
      setDisplayedProperties((prev) => [...prev, ...newProperties]);
      setIsLoading(false);
      setPage((prev) => prev + 1);
    }, 1000);
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMoreProperties();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [loadMoreProperties, isLoading]);

  const handleQuickView = (property: Property) => {
    setSelectedProperty(property);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedProperty(null), 300);
  };

  return (
    <div className="min-h-screen bg-airbnb-cream relative">
      {/* Subtle noise texture */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")` 
           }} 
      />
      <Header />
      <div className="pt-[72px]">
        <SearchBar />
        <FilterChips 
          activeFilter={activeFilter} 
          onFilterChange={setActiveFilter} 
        />
        <PropertyGrid 
          properties={displayedProperties}
          onQuickView={handleQuickView}
        />
        {isLoading && <PropertyGridSkeleton />}
        <div ref={observerRef} className="h-20" />
      </div>
      <MapToggle />
      <PropertyDrawer
        property={selectedProperty}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}
