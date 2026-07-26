import React from "react";

export function LoadingSkeleton() {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Overview stats grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 h-32 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <div className="h-4 w-20 bg-slate-100 rounded"></div>
              <div className="h-8 w-8 bg-slate-100 rounded-lg"></div>
            </div>
            <div className="h-8 w-24 bg-slate-200 rounded mt-4"></div>
          </div>
        ))}
      </div>

      {/* Main details sections skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-xl p-6 space-y-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 bg-slate-100 rounded-full"></div>
            <div className="h-5 w-40 bg-slate-100 rounded"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 w-12 bg-slate-100 rounded"></div>
            <div className="h-7 w-full bg-slate-200 rounded"></div>
          </div>
          <div className="space-y-3 mt-6">
            <div className="h-4 w-24 bg-slate-100 rounded"></div>
            <div className="h-20 w-full bg-slate-200 rounded"></div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-100 rounded-xl p-6 h-48 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 bg-slate-100 rounded-full"></div>
              <div className="h-5 w-32 bg-slate-100 rounded"></div>
            </div>
            <div className="h-10 w-28 bg-slate-200 rounded mt-4"></div>
            <div className="h-4 w-full bg-slate-100 rounded"></div>
          </div>
          <div className="bg-white border border-slate-100 rounded-xl p-6 h-48 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 bg-slate-100 rounded-full"></div>
              <div className="h-5 w-32 bg-slate-100 rounded"></div>
            </div>
            <div className="h-10 w-28 bg-slate-200 rounded mt-4"></div>
            <div className="h-4 w-full bg-slate-100 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
