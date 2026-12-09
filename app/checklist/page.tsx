"use client";

import { getCollectibles, getQuests } from "@/lib/objectives";
import ProgressBar from "@/components/display/ProgressBar";
import ObjectiveControls from "@/components/input/ObjectiveControls";
import { useSave } from "@/components/SaveProvider";

export default function ChecklistPage() {
  const { isDone, isGivenUp } = useSave();

  // Quests and collectibles are both shown as one checklist.
  const items = [...getQuests(), ...getCollectibles()];

  // Given-up items aren't tracked, so they don't count toward the total.
  const tracked = items.filter((item) => !isGivenUp(item.id));
  const completed = tracked.filter((item) => isDone(item.id)).length;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Checklist</h1>
      <ProgressBar title="Progress" completed={completed} total={tracked.length} />

      {items.map((item) => (
        <div key={item.id} className="rounded-lg bg-zinc-900 p-4">
          <h2 className="font-semibold">{item.name}</h2>
          {"category" in item && <p className="text-xs text-zinc-500">{item.category}</p>}
          <p className="mb-3 text-sm text-zinc-400">{item.description}</p>
          {"steps" in item && (
            <ol className="mb-3 list-decimal pl-5 text-sm text-zinc-500">
              {item.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          <ObjectiveControls id={item.id} />
        </div>
      ))}
    </div>
  );
}
