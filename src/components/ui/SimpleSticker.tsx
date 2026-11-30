import React from "react";
import { ClipboardList } from "lucide-react";

// Small sticker: this step reuses Simple (project management) from the Digital team.
export const SimpleSticker: React.FC<{ className?: string; compact?: boolean; children?: React.ReactNode }> = ({ className = "", compact = false, children }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-md border border-[#D9A441] bg-[#FFF1D6] font-bold text-[#6B3A00] shadow-sm ${compact ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-1.5 text-xs"} ${className}`}
    style={{ transform: "rotate(-1deg)" }}
  >
    <ClipboardList className={compact ? "h-3 w-3" : "h-4 w-4"} aria-hidden="true" />
    {children ?? "From Simple"}
  </span>
);
