"use client";

import { useSave } from "@/components/SaveProvider";
import { getCollectibles, getQuests } from "@/lib/objectives";
import { grubs } from "@/data/collectibles/grubs";
import { charms } from "@/data/collectibles/charms";
import { wanderersJournals } from "@/data/collectibles/wanderersJournals";
import { kingsIdols } from "@/data/collectibles/kingsIdols";
import { hallownestSeals } from "@/data/collectibles/hallownestSeals";
import { arcaneEggs } from "@/data/collectibles/arcaneEggs";

// The ids here must match the ones each completionist page saves with.
const ids = (items: { id: number }[], prefix: string) => items.map((item) => `${prefix}-${item.id}`);

const groups = [
  { name: "Quests", ids: getQuests().map((q) => q.id) },
  { name: "Collectibles", ids: getCollectibles().map((c) => c.id) },
  { name: "Grubs", ids: ids(grubs, "grub") },
  { name: "Charms", ids: ids(charms, "charm") },
  { name: "Wanderer's Journals", ids: ids(wanderersJournals, "wanderers-journals") },
  { name: "King's Idols", ids: ids(kingsIdols, "kingsIdol") },
  { name: "Hallownest Seals", ids: ids(hallownestSeals, "hallownestSeal") },
  { name: "Arcane Eggs", ids: ids(arcaneEggs, "arcaneEgg") },
];

export default function Home() {
  const { isDone, isGivenUp } = useSave();

  // Given-up items aren't tracked, so they're left out.
  const counts = groups.map((group) => {
    const tracked = group.ids.filter((id) => !isGivenUp(id));
    return { name: group.name, done: tracked.filter((id) => isDone(id)).length, total: tracked.length };
  });

  const done = counts.reduce((sum, c) => sum + c.done, 0);
  const total = counts.reduce((sum, c) => sum + c.total, 0);
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="mx-auto max-w-lg py-24 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">VoidTracker</h1>
      <p className="mt-6 font-mono text-sm text-zinc-500">
        {done} / {total} · {percent}%
      </p>
      <div className="mt-2 h-px bg-zinc-800">
        <div className="h-px bg-zinc-100" style={{ width: `${percent}%` }} />
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-500">
        {counts.map((c) => (
          <li key={c.name}>
            {c.name} <span className="font-mono text-zinc-300">{c.done}/{c.total}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
