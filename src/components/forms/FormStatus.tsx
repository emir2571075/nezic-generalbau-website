"use client";

export function FormStatus({ id, status, message }: { id: string; status: "idle" | "sending" | "success" | "error"; message: string; className?: string }) {
  return (
    <div id={id} role="status" aria-live="polite" className="status" data-state={status}>
      {message && <p>{message}</p>}
    </div>
  );
}
