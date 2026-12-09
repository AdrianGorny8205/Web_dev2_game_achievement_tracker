"use client";

import { ancientEggs } from "@/data/collectibles/ancientEggs";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalAncientEggs = ancientEggs.length;

    const collectedAncientEggs = ancientEggs.filter((item) =>
        isDone(`ancientEgg-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Ancient Eggs Locations
            </h1>

            <ProgressBar
                title="Ancient Eggs Collected"
                completed={collectedAncientEggs}
                total={totalAncientEggs}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {ancientEggs.map((item) => (
                    <CollectableCard
                        key={`ancientEgg-${item.id}`}
                        collectable={{
                            id: `ancientEgg-${item.id}`,
                            title: item.location,
                            description: item.description,
                            imageUrl: item.imageLink
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
