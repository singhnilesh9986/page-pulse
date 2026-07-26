import React from "react";

interface ErrorBannerProps {
  message: string;
  onClear?: () => void;
}

export function ErrorBanner({ message, onClear }: ErrorBannerProps) {
  return (
    <div className="bg-white border border-rose-200 rounded-xl p-5 flex items-start gap-4 animate-fade-in shadow-[0_4px_16px_rgba(244,63,94,0.06)] w-full">
      <div className="p-2 rounded-lg bg-rose-50 text-rose-600 shrink-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-rose-900">Analysis Failed</h4>
        <p className="text-sm text-rose-700 mt-1 leading-relaxed break-words">
          {message}
        </p>
      </div>
      {onClear && (
        <button
          onClick={onClear}
          className="text-rose-450 hover:text-rose-750 transition-colors p-1 rounded-lg hover:bg-rose-50 shrink-0"
          aria-label="Dismiss error"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
