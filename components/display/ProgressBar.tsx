"use client";

// Shows how many of the given achievements are done.
import { useSave } from "@/components/SaveProvider";

export default function ProgressBar({ ids, label = "Progress" }: { ids: string[]; label?: string }) {
  const { isDone, isGivenUp } = useSave();

  const tracked = ids.filter((id) => !isGivenUp(id));
  const done = tracked.filter((id) => isDone(id)).length;
  const percent = tracked.length === 0 ? 0 : Math.round((done / tracked.length) * 100);
  const gaveUp = ids.length - tracked.length;

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-sm text-zinc-300">
        <span>{label}</span>
        <span>
          {done} / {tracked.length} ({percent}%)
          {gaveUp > 0 && <span className="text-zinc-500"> · {gaveUp} given up</span>}
        </span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-zinc-800"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={label}
      >
        <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
