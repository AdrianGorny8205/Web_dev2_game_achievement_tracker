"use client";

import { charms } from "@/data/collectibles/charms";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalCharms = charms.length;

    const collectedCharms = charms.filter((item) =>
        isDone(`charm-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Charms Locations
            </h1>

            <ProgressBar
                title="Charms Collected"
                completed={collectedCharms}
                total={totalCharms}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {charms.map((item) => (
                    <CollectableCard
                        key={`charm-${item.id}`}
                        collectable={{
                            id: `charm-${item.id}`,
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
