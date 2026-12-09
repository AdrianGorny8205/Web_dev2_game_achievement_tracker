"use client";

import { useSave } from "@/components/SaveProvider";
import { getCollectibles, getQuests } from "@/lib/objectives";
import { grubs } from "@/data/collectibles/grubs";

export default function Home() {
  const { isDone, isGivenUp } = useSave();

  // Counts what's done out of what's still being tracked (given-up items are left out).
  function count(ids: string[]) {
    const tracked = ids.filter((id) => !isGivenUp(id));
    return { done: tracked.filter((id) => isDone(id)).length, total: tracked.length };
  }

  const progress = [
    { name: "Checklist", ...count([...getQuests(), ...getCollectibles()].map((item) => item.id)) },
    { name: "Grubs", ...count(grubs.map((g) => `grub-${g.id}`)) },
  ];

  const done = progress.reduce((sum, p) => sum + p.done, 0);
  const total = progress.reduce((sum, p) => sum + p.total, 0);
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-12 py-16">
      <div className="text-center">
        <h1 className="text-5xl font-semibold tracking-tight">VoidTracker</h1>
        <p className="mt-4 font-mono text-sm text-zinc-500">
          {done} of {total} · {percent}%
        </p>
      </div>

      <ul className="flex w-full flex-col gap-5">
        {progress.map((p) => (
          <li key={p.name}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span>{p.name}</span>
              <span className="font-mono text-zinc-400">
                {p.done}/{p.total}
              </span>
            </div>
            <div className="h-px bg-zinc-800">
              <div
                className="h-px bg-zinc-100"
                style={{ width: `${p.total === 0 ? 0 : (p.done / p.total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
