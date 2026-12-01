"use client";

import { cn } from "@/lib/cn";

export function FormStatus({
  id,
  status,
  message,
  className,
}: {
  id: string;
  status: "idle" | "sending" | "success" | "error";
  message: string;
  className?: string;
}) {
  return (
    <div id={id} role="status" aria-live="polite" className={cn("min-h-[1.5rem]", className)}>
      {message && (
        <p
          className={cn(
            "flex items-start gap-3 border-l-2 pl-4 text-[0.95rem] leading-relaxed",
            status === "success" ? "border-signal" : "border-signal text-signal"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
