"use client";

import { Property } from "@/types/property";
import { X, Star, MapPin, Users, Bed, Bath, Wifi } from "lucide-react";
import { useState } from "react";
import { DefaultButton } from "@/components/DefaultButton";

interface PropertyDrawerProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyDrawer({ property, isOpen, onClose }: PropertyDrawerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 transition-transform duration-300 max-h-[85vh] overflow-y-auto ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-fraunces font-bold text-2xl text-airbnb-charcoal">
            Property Details
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="w-6 h-6 text-airbnb-charcoal" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Image Gallery */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
            <img
              src={property.images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    idx === currentImageIndex
                      ? "bg-white w-6"
                      : "bg-white/60 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Title and Rating */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="font-fraunces font-bold text-3xl text-airbnb-charcoal leading-tight">
                {property.title}
              </h3>
              {property.isSuperhost && (
                <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-airbnb-charcoal whitespace-nowrap">
                  Superhost
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-airbnb-charcoal stroke-airbnb-charcoal" />
                <span className="font-semibold text-airbnb-charcoal">
                  {property.rating}
                </span>
                <span className="text-airbnb-gray">({property.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-airbnb-gray">
                <MapPin className="w-4 h-4" />
                <span>{property.location}</span>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="border-t border-b border-gray-200 py-6">
            <h4 className="font-semibold text-lg text-airbnb-charcoal mb-4">
              What this place offers
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-airbnb-gray" />
                <span className="text-airbnb-charcoal">4 guests</span>
              </div>
              <div className="flex items-center gap-3">
                <Bed className="w-5 h-5 text-airbnb-gray" />
                <span className="text-airbnb-charcoal">2 bedrooms</span>
              </div>
              <div className="flex items-center gap-3">
                <Bath className="w-5 h-5 text-airbnb-gray" />
                <span className="text-airbnb-charcoal">2 bathrooms</span>
              </div>
              <div className="flex items-center gap-3">
                <Wifi className="w-5 h-5 text-airbnb-gray" />
                <span className="text-airbnb-charcoal">Wifi</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-semibold text-lg text-airbnb-charcoal mb-3">
              About this place
            </h4>
            <p className="text-airbnb-gray leading-relaxed">
              Discover the perfect getaway in this beautifully designed space. 
              Whether you're looking for a peaceful retreat or an adventure-filled vacation, 
              this property offers everything you need for an unforgettable stay.
            </p>
          </div>

          {/* Pricing and Book Button */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 -mx-6 px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-airbnb-charcoal">
                ${property.price}
                <span className="text-base font-normal text-airbnb-gray"> night</span>
              </p>
              {property.availableDates && (
                <p className="text-sm text-airbnb-gray">{property.availableDates}</p>
              )}
            </div>
            <DefaultButton variant="primary" className="px-8">
              Reserve
            </DefaultButton>
          </div>
        </div>
      </div>
    </>
  );
}
