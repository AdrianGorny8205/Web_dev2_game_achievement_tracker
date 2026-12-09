"use client";

import { hallownestSeals } from "@/data/collectibles/hallownestSeals";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalHallownestSeals = hallownestSeals.length;

    const collectedHallownestSeals = hallownestSeals.filter((item) =>
        isDone(`hallownestSeal-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Hallownest Seals Locations
            </h1>

            <ProgressBar
                title="Hallownest Seals Collected"
                completed={collectedHallownestSeals}
                total={totalHallownestSeals}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {hallownestSeals.map((item) => (
                    <CollectableCard
                        key={`hallownestSeal-${item.id}`}
                        collectable={{
                            id: `hallownestSeal-${item.id}`,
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
