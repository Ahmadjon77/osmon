// src/components/ui/pagination.jsx   ← shu faylni yarating

import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ children }) {
  return <nav className="flex justify-center mt-12">{children}</nav>;
}

export function PaginationContent({ children }) {
  return <div className="flex items-center gap-1">{children}</div>;
}

export function PaginationItem({ children }) {
  return <div>{children}</div>;
}

export function PaginationLink({ isActive, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`w-10 h-10 rounded-md text-sm font-medium transition-all ${
        isActive
          ? "bg-black text-white"
          : "hover:bg-gray-100 text-gray-700"
      }`}
    >
      {children}
    </button>
  );
}

export function PaginationPrevious({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-1 px-3 h-10 rounded-md text-sm font-medium transition-all ${
        disabled
          ? "text-gray-400 cursor-not-allowed"
          : "hover:bg-gray-100 text-gray-700"
      }`}
    >
      <ChevronLeft className="w-4 h-4" />
      Previous
    </button>
  );
}

export function PaginationNext({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-1 px-3 h-10 rounded-md text-sm font-medium transition-all ${
        disabled
          ? "text-gray-400 cursor-not-allowed"
          : "hover:bg-gray-100 text-gray-700"
      }`}
    >
      Next
      <ChevronRight className="w-4 h-4" />
    </button>
  );
}

export function PaginationEllipsis() {
  return <span className="px-2 text-gray-500">...</span>;
}