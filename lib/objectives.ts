// Reads the game data files in /data and hands them to the pages.
import questsData from "@/data/quests.json";
import collectiblesData from "@/data/collectibles.json";

export type Quest = {
  id: string;
  name: string;
  description: string;
  locationId?: string;
  steps: string[];
};

export type Collectible = {
  id: string;
  name: string;
  description: string;
  category: string;
  locationId?: string;
};

export function getQuests(): Quest[] {
  return questsData as Quest[];
}

export function getCollectibles(): Collectible[] {
  return collectiblesData as Collectible[];
}
