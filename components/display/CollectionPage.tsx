"use client";

// The page for one completionist collection: a progress bar, then a card for each item
// with mark done, give up and notes. Given-up items are left out of the progress total.
import CollectableCard from "@/components/display/collectableCard";
import ProgressBar from "@/components/display/ProgressBar";
import { useSave } from "@/components/SaveProvider";
import { getCollection, saveId } from "@/data/collections";

export default function CollectionPage({ slug }: { slug: string }) {
  const { isDone, isGivenUp } = useSave();
  const collection = getCollection(slug);

  const tracked = collection.items.filter((item) => !isGivenUp(saveId(collection, item)));
  const completed = tracked.filter((item) => isDone(saveId(collection, item))).length;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-white mb-4">{collection.name}</h1>

      <ProgressBar title={`${collection.name} Collected`} completed={completed} total={tracked.length} />

      {collection.items.length === 0 && <p className="text-zinc-500">Nothing added here yet.</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        {collection.items.map((item) => (
          <CollectableCard
            key={saveId(collection, item)}
            collectable={{
              id: saveId(collection, item),
              title: item.name ?? item.location,
              description: item.description,
              imageUrl: item.imageLink,
            }}
          />
        ))}
      </div>
    </div>
  );
}
