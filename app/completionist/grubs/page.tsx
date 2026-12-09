
"use client";

import { grubs } from "@/data/collectibles/grubs";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone, isGivenUp } = useSave();

    // Given-up grubs aren't tracked, so they don't count toward the total.
    const trackedGrubs = grubs.filter((item) => !isGivenUp(`grub-${item.id}`));
    const totalGrubs = trackedGrubs.length;

    const collectedGrubs = trackedGrubs.filter((item) =>
        isDone(`grub-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Grubs Locations
            </h1>

            <ProgressBar
                title="Grubs Collected"
                completed={collectedGrubs}
                total={totalGrubs}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {grubs.map((item) => (
                    <CollectableCard
                        key={`grub-${item.id}`}
                        collectable={{
                            id: `grub-${item.id}`,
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
