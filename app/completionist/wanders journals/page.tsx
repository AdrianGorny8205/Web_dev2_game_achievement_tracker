"use client";

import { wandersJournals } from "@/data/collectibles/wandersJournals";
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";

export default function Home() {
    const { isDone } = useSave();

    const totalWandersJournals = wandersJournals.length;

    const collectedWandersJournals = wandersJournals.filter((item) =>
        isDone(`wandersJournals-${item.id}`)
    ).length;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white mb-4">
                Wanders Journals Locations
            </h1>

            <ProgressBar
                title="Wanders Journals  Collected"
                completed={collectedWandersJournals}
                total={totalWandersJournals}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {wandersJournals.map((item) => (
                    <CollectableCard
                        key={`wandersJournals-${item.id}`}
                        collectable={{
                            id: `wanders-journals-${item.id}`,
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
