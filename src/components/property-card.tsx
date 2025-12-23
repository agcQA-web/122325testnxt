"use client";

import { Property } from "@/types/property";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface PropertyCardProps {
  property: Property;
  index: number;
  onQuickView?: (property: Property) => void;
}

export function PropertyCard({ property, index, onQuickView }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const previousImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleMouseDown = () => {
    const timer = setTimeout(() => {
      if (onQuickView) {
        onQuickView(property);
      }
    }, 500);
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onQuickView) {
      onQuickView(property);
    }
  };

  const waveDelay = Math.floor(index / 3) * 100;
  const staggerDelay = (index % 3) * 100;

  return (
    <div
      className="group cursor-pointer animate-scale-in"
      style={{ animationDelay: `${waveDelay + staggerDelay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      onContextMenu={handleContextMenu}
    >
      <div className="bg-white rounded-xl overflow-hidden soft-shadow hover:soft-shadow-hover transition-all duration-200 hover:scale-[1.02]">
        {/* Image Carousel */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="relative w-full h-full image-border">
            {property.images.map((image, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  idx === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={image}
                  alt={`${property.title} - Image ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-radial from-transparent to-black/10" />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {isHovered && property.images.length > 1 && (
            <>
              <button
                onClick={previousImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4 text-airbnb-charcoal" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4 text-airbnb-charcoal" />
              </button>
            </>
          )}

          {/* Wishlist Heart */}
          <button
            onClick={toggleWishlist}
            className="absolute top-3 right-3 p-2 hover:scale-110 transition-transform duration-200"
          >
            <Heart
              className={`w-6 h-6 ${
                isWishlisted
                  ? "fill-airbnb-coral stroke-airbnb-coral"
                  : "fill-white/70 stroke-white"
              }`}
            />
          </button>

          {/* Dot Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    idx === currentImageIndex
                      ? "bg-white w-2"
                      : "bg-white/60"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Superhost Badge */}
          {property.isSuperhost && (
            <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-airbnb-charcoal shadow-md">
              Superhost
            </div>
          )}
        </div>

        {/* Property Details */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-fraunces font-bold text-[20px] text-airbnb-charcoal leading-tight line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-airbnb-charcoal stroke-airbnb-charcoal" />
              <span className="text-sm font-semibold text-airbnb-charcoal">
                {property.rating}
              </span>
            </div>
          </div>

          <p className="text-[14px] text-airbnb-gray">
            {property.location}
          </p>

          {property.availableDates && (
            <p className="text-[14px] text-airbnb-gray">
              {property.availableDates}
            </p>
          )}

          <div className="pt-2">
            <p className="text-airbnb-charcoal">
              <span className="text-[16px] font-bold">${property.price}</span>
              <span className="text-[14px] text-airbnb-gray"> night</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
