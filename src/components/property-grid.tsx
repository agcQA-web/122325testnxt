"use client";

import { Property } from "@/types/property";
import { PropertyCard } from "./property-card";

interface PropertyGridProps {
  properties: Property[];
  onQuickView?: (property: Property) => void;
}

export function PropertyGrid({ properties, onQuickView }: PropertyGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property, index) => (
          <PropertyCard 
            key={property.id} 
            property={property} 
            index={index}
            onQuickView={onQuickView}
          />
        ))}
      </div>
    </div>
  );
}
