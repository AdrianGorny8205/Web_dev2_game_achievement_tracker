"use client";

import { useState } from "react";
import CollectableCard from "@/components/display/collectableCard";
import CollectibleTab from "@/components/display/collectibleTab";
import { arcaneEggs } from "@/data/collectibles/arcaneEggs";
import { charmNotches } from "@/data/collectibles/charmNotches";
import { charms } from "@/data/collectibles/charms";
import { grubs } from "@/data/collectibles/grubs";
import { hallownestSeals } from "@/data/collectibles/hallownestSeals";
import { kingsIdols } from "@/data/collectibles/kingsIdols";
import { maskShards } from "@/data/collectibles/maskShards";
import { paleOre } from "@/data/collectibles/paleOre";
import { vesselFragments } from "@/data/collectibles/vesselFragments";
import { wanderersJournals } from "@/data/collectibles/wanderersJournals";
import { collectibleTypes } from "@/data/collectibleTypes";
import { useSave } from "@/components/SaveProvider";
import ProgressBar from "@/components/display/ProgressBar";

interface collectibleObject {
  id: number;
  location: string;
  description: string;
  name: string;
  imageLink: string;
}

// Keyed by the ids in collectibleTypes.
const collectibleArrays: Record<string, collectibleObject[]> = {
  arcaneEgg: arcaneEggs,
  charmNotch: charmNotches,
  charm: charms,
  grub: grubs,
  hallownestSeal: hallownestSeals,
  kingsIdol: kingsIdols,
  maskShard: maskShards,
  paleOre: paleOre,
  vesselFragment: vesselFragments,
  wanderersJournal: wanderersJournals,
};

// Save ids are `${type id}-${item id}`, the same as each collection's own page.
// Wanderer's Journals is the one page that saves with a different prefix.
const savePrefix = (typeId: string) =>
  typeId === "wanderersJournal" ? "wanderers-journals" : typeId;

export default function Home() {
  const { isDone } = useSave();
  const [currentCollectible, setCurrentCollectible] = useState(
    collectibleTypes[0].id,
  );

  const currentCollectibleArray = collectibleArrays[currentCollectible];
  const currentCollectibleName =
    collectibleTypes.find((type) => type.id === currentCollectible)?.name ?? "";
  const prefix = savePrefix(currentCollectible);
  const currentCollected = currentCollectibleArray.filter((item) =>
    isDone(`${prefix}-${item.id}`),
  ).length;

  return (
    <div>
      <div className="flex flex-row flex-nowrap" id="tabs-container">
        {collectibleTypes.map((item) => (
          <CollectibleTab
            key={item.id}
            id={item.id}
            name={item.name}
            imageLink={item.imageLink}
            selected={item.id === currentCollectible}
            onSelect={setCurrentCollectible}
          />
        ))}
      </div>

      <ProgressBar
        title={`${currentCollectibleName} collected:`}
        completed={currentCollected}
        total={currentCollectibleArray.length}
      />

      <div id="cards-container">
        {currentCollectibleArray.map((item) => (
          <CollectableCard
            key={`${prefix}-${item.id}`}
            collectable={{
              id: `${prefix}-${item.id}`,
              title: item.name,
              description: item.description,
              imageUrl: item.imageLink,
              location: item.location,
            }}
          />
        ))}
      </div>
    </div>
  );
}
