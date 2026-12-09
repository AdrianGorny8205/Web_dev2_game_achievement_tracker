"use client";

import { grubs } from "@/data/collectibles/grubs";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import ObjectiveControls from "@/components/input/ObjectiveControls";
import { useState } from "react";

export default function Home() {
  const [showgrubs, setShowGrubs] = useState(false);

  return (
    <div className="flex flex-col gap-4 p-4">
      <p className="text-sm text-zinc-500">Grubs Locations</p>
      {/* Saved ids are strings, so each grub is saved as "grub-<number>". */}
      <ProgressBar ids={grubs.map((g) => `grub-${g.id}`)} label="Grubs rescued" />

      <button onClick={() => setShowGrubs(!showgrubs)} className="self-start rounded bg-blue-600 px-4 py-2 text-white">
        {showgrubs ? "Hide" : "Show"}
      </button>

      {showgrubs && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {grubs.map((item) => (
            <CollectableCard key={item.id} collectable={{ ...item, imageUrl: item.imageLink }}>
              <ObjectiveControls id={`grub-${item.id}`} />
            </CollectableCard>
          ))}
        </div>
      )}
    </div>
  );
}
