"use client";

import { Map } from "lucide-react";
import { DefaultButton } from "@/components/DefaultButton";

export function MapToggle() {
  return (
    <DefaultButton 
      variant="secondary" 
      className="fixed bottom-6 right-6 rounded-full soft-shadow hover:soft-shadow-hover flex items-center gap-2 z-50"
    >
      <Map className="w-5 h-5" />
      Show map
    </DefaultButton>
  );
}
