"use client";

import { grubs } from "@/data/collectibles/grubs";
import CollectableCard from "@/components/display/collectableCard";
import { useState } from "react";

export default function Home() {
  const [showgrubs, setShowGrubs] = useState(false);

  return (
    <div className="p-4">
      <p className="text-sm text-zinc-500 mb-4">
        Grubs Locations
      </p>
      <button
        onClick={() => setShowGrubs(!showgrubs)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {showgrubs ? "Hide" : "Show"}
      </button>

      {showgrubs && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
          {grubs.map((item) => (
            <CollectableCard
              key={`grub-${item.id}`}
              collectable={{ ...item, imageUrl: item.imageLink }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
