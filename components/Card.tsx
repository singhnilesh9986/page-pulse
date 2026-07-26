import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export function Card({ children, className = "", hoverGlow = false, ...props }: CardProps) {
  return (
    <div
      className={`bg-card-bg border border-card-border rounded-xl p-6 transition-all duration-300 ease-out shadow-[0_1px_3px_rgba(15,23,42,0.03),0_1px_2px_rgba(15,23,42,0.05)] ${
        hoverGlow 
          ? "hover:border-slate-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)] hover:-translate-y-0.5" 
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
