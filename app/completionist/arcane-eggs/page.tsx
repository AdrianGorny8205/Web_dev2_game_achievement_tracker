"use client";

import { arcaneEggs } from "@/data/collectibles/arcaneEggs";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalArcaneEggs = arcaneEggs.length;

    const collectedArcaneEggs = arcaneEggs.filter((item) =>
        isDone(`arcaneEgg-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Arcane Eggs Locations
            </h1>

            <ProgressBar
                title="Arcane Eggs Collected"
                completed={collectedArcaneEggs}
                total={totalArcaneEggs}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {arcaneEggs.map((item) => (
                    <CollectableCard
                        key={`arcaneEgg-${item.id}`}
                        collectable={{
                            id: `arcaneEgg-${item.id}`,
                            location: item.location,
                            description: item.description,
                            imageUrl: item.imageLink
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
