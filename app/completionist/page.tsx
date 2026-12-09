"use client";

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

export default function Home() {
  const { isDone } = useSave();

  let currentCollectible = "arcane-egg";
  let currentCollectibleArray = arcaneEggs;
  let currentCollected = arcaneEggs.filter((item) =>
    isDone(`arcane-egg-${item.id}`),
  ).length;
  let currentCollectibleName = "Arcane Eggs";

  return (
    <div>
      <div className="flex flex-row flex-nowrap" id="tabs-container">
        {collectibleTypes.map((item) => (
          <CollectibleTab
            key={item.id}
            id={item.id}
            name={item.name}
            imageLink={item.imageLink}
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
            key={`${currentCollectible}-${item.id}`}
            collectable={{
              id: `${currentCollectible}-${item.id}`,
              title: "",
              description: item.description,
              imageUrl: item.imageLink,
              location: "",
            }}
          />
        ))}
      </div>
    </div>
  );
}
