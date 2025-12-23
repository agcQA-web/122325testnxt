"use client";

import { cn } from "@/lib/utils";
import { forwardRef, ButtonHTMLAttributes, ReactNode } from "react";

export interface DefaultButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The variant style of the button */
  variant?: "primary" | "secondary" | "outline" | "destructive";
  /** Whether the button is in a loading state */
  isLoading?: boolean;
  /** Children content */
  children?: ReactNode;
  /** Additional className to merge */
  className?: string;
}

const variantStyles = {
  primary: "bg-airbnb-coral text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#E31C5F] transition-colors duration-200",
  secondary: "bg-airbnb-charcoal text-white px-6 py-3 rounded-xl font-semibold hover:bg-airbnb-charcoal/90 transition-colors duration-200",
  outline: "border-2 border-airbnb-charcoal text-airbnb-charcoal bg-transparent px-6 py-3 rounded-xl font-semibold hover:bg-airbnb-charcoal hover:text-white transition-all duration-200",
  destructive: "bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200",
};

const DefaultButton = forwardRef<HTMLButtonElement, DefaultButtonProps>(
  ({ variant = "secondary", className, children, disabled, isLoading, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          variantStyles[variant],
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {children}
      </button>
    );
  }
);

DefaultButton.displayName = "DefaultButton";

export { DefaultButton };
