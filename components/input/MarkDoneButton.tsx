"use client";

// Marks an achievement as done. Press again to undo.
import { useSave } from "@/components/SaveProvider";

export default function MarkDoneButton({ id }: { id: string }) {
  const { isDone, toggleDone } = useSave();

  return (
    <button onClick={() => toggleDone(id)} className="rounded border border-green-600 px-3 py-1 text-sm text-green-400">
      {isDone(id) ? "✓ Done" : "Mark done"}
    </button>
  );
}
