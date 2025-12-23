"use client";

import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes, ReactNode } from "react";

export interface TestProps extends HTMLAttributes<HTMLDivElement> {
  /** Children content */
  children?: ReactNode;
  /** Additional className to merge */
  className?: string;
}

const Test = forwardRef<HTMLDivElement, TestProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("", className)} {...props}>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Header 1
        </h1>
        {children}
      </div>
    );
  }
);

Test.displayName = "Test";

export { Test };
