import React from "react";

interface MetricBadgeProps {
  value: string | number;
  label?: string;
  variant: "success" | "warning" | "error" | "info";
  className?: string;
}

export function MetricBadge({ value, label, variant, className = "" }: MetricBadgeProps) {
  const variantStyles = {
    success: "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning: "bg-amber-50 text-amber-900 border-amber-200",
    error: "bg-rose-50 text-rose-800 border-rose-200",
    info: "bg-blue-50 text-blue-800 border-blue-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold rounded-full border ${variantStyles[variant]} ${className}`}
    >
      <span>{value}</span>
      {label && <span className="opacity-90 font-medium">{label}</span>}
    </span>
  );
}
