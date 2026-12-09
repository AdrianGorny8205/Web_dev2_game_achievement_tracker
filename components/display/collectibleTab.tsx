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
import CollectableCard from "./collectableCard";

interface collectibleTabProps {
  id: string;
  name: string;
  imageLink: string;
}

interface collectibleObject {
  id: number;
  location: string;
  description: string;
  name: string;
  imageLink: string;
}

const collectibleArrays: Record<string, collectibleObject[]> = {
  arcaneEggs: arcaneEggs,
  charmNotches: charmNotches,
  charms: charms,
  grubs: grubs,
  hallownestSeals: hallownestSeals,
  kingsIdols: kingsIdols,
  maskShards: maskShards,
  paleOre: paleOre,
  vesselFragments: vesselFragments,
  wanderersJournals: wanderersJournals,
};

const CollectibleTab = (collectible: collectibleTabProps) => {
  function handleClick() {
    const cardsElement = document.getElementById("cards-container");
    cardsElement!.innerHTML = /*html*/ `
      ${collectibleArrays[collectible.id].map((item) => (
        <CollectableCard
          key={`${collectible.id}-${item.id}`}
          collectable={{
            id: `${collectible.id}-${item.id}`,
            title: item.name,
            description: item.description,
            imageUrl: item.imageLink,
            location: item.location,
          }}
        />
      ))}`;
  }

  return (
    <button
      className="flex p-2 bg-gray-900 rounded-t-xl h-25 items-center"
      id={collectible.id}
      onClick={handleClick}
    >
      <img
        src={collectible.imageLink}
        alt={collectible.name}
        className="max-h-8 max-w-8"
      />
      <p className="text-xs">{collectible.name}</p>
    </button>
  );
};

export default CollectibleTab;
