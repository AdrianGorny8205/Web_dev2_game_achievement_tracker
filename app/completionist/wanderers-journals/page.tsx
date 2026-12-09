"use client";

import { wanderersJournals } from "@/data/collectibles/wanderersJournals";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalWanderersJournals = wanderersJournals.length;

    const collectedWanderersJournals = wanderersJournals.filter((item) =>
        isDone(`wanderers-journals-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Wanderers Journals Locations
            </h1>

            <ProgressBar
                title="Wanderers Journals  Collected"
                completed={collectedWanderersJournals}
                total={totalWanderersJournals}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {wanderersJournals.map((item) => (
                    <CollectableCard
                        key={`wanderersJournals-${item.id}`}
                        collectable={{
                            id: `wanderers-journals-${item.id}`,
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
