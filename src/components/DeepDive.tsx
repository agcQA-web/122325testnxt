"use client";

import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes, ReactNode } from "react";

export interface DeepDiveProps extends HTMLAttributes<HTMLDivElement> {
  /** Title of the deep dive section */
  title?: string;
  /** Description or subtitle */
  description?: string;
  /** Children content */
  children?: ReactNode;
  /** Additional className to merge */
  className?: string;
  /** Variant style */
  variant?: "default" | "bordered" | "elevated";
}

const variantStyles = {
  default: "bg-white p-6 rounded-xl",
  bordered: "bg-white p-6 rounded-xl border-2 border-gray-200",
  elevated: "bg-white p-6 rounded-xl shadow-lg",
};

const DeepDive = forwardRef<HTMLDivElement, DeepDiveProps>(
  ({ title, description, children, variant = "default", className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {title && (
          <h3 className="text-2xl font-semibold text-airbnb-charcoal mb-2">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-gray-600 mb-4">
            {description}
          </p>
        )}
        <div className="mt-4">
          {children}
        </div>
      </div>
    );
  }
);

DeepDive.displayName = "DeepDive";

export { DeepDive };
