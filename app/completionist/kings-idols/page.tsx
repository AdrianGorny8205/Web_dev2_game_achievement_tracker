"use client";

import { kingsIdols } from "@/data/collectibles/kingsIdols";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalKingsIdols = kingsIdols.length;

    const collectedKingsIdols = kingsIdols.filter((item) =>
        isDone(`kingsIdol-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Kings Idols Locations
            </h1>

            <ProgressBar
                title="Kings Idols Collected"
                completed={collectedKingsIdols}
                total={totalKingsIdols}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {kingsIdols.map((item) => (
                    <CollectableCard
                        key={`kingsIdol-${item.id}`}
                        collectable={{
                            id: `kingsIdol-${item.id}`,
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
