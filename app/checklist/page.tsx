import { getCollectibles, getQuests } from "@/lib/objectives";
import ProgressBar from "@/components/display/ProgressBar";
import ObjectiveControls from "@/components/input/ObjectiveControls";

export default function ChecklistPage() {
  // Quests and collectibles are both shown as one checklist.
  const items = [...getQuests(), ...getCollectibles()];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Checklist</h1>
      <ProgressBar ids={items.map((item) => item.id)} />

      {items.map((item) => (
        <div key={item.id} className="rounded-lg bg-zinc-900 p-4">
          <h2 className="font-semibold">{item.name}</h2>
          <p className="mb-3 text-sm text-zinc-400">{item.description}</p>
          <ObjectiveControls id={item.id} />
        </div>
      ))}
    </div>
  );
}
