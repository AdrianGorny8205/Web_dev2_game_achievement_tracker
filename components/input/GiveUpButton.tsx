"use client";

// Stops tracking an achievement so it no longer counts toward progress. Press again to track it.
import { useSave } from "@/components/SaveProvider";

export default function GiveUpButton({ id }: { id: string }) {
  const { isGivenUp, toggleGiveUp } = useSave();

  return (
    <button onClick={() => toggleGiveUp(id)} className="rounded border border-red-600 px-3 py-1 text-sm text-red-400">
      {isGivenUp(id) ? "Track again" : "Give up"}
    </button>
  );
}
