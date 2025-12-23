"use client";

import { cn } from "@/lib/utils";
import { forwardRef, ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonComponentProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The variant style of the button */
  variant?: "outline-charcoal" | "outline-coral" | "outline-subtle";
  /** Children content */
  children?: ReactNode;
  /** Additional className to merge */
  className?: string;
}

const variantStyles = {
  "outline-charcoal": "border-2 border-airbnb-charcoal text-airbnb-charcoal bg-transparent px-6 py-3 rounded-xl font-semibold hover:bg-airbnb-charcoal hover:text-white transition-all duration-200",
  "outline-coral": "border-2 border-airbnb-coral text-airbnb-coral bg-transparent px-6 py-3 rounded-xl font-semibold hover:bg-airbnb-coral hover:text-white transition-all duration-200",
  "outline-subtle": "border border-gray-300 text-airbnb-charcoal bg-white px-6 py-3 rounded-full font-medium hover:shadow-md transition-all duration-200",
};

const ButtonComponent = forwardRef<HTMLButtonElement, ButtonComponentProps>(
  ({ variant = "outline-charcoal", className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

ButtonComponent.displayName = "ButtonComponent";

export { ButtonComponent };
