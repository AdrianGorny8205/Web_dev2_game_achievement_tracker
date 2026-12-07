// Reads the game data files in /data and hands them to the pages.
import questsData from "@/data/quests.json";
import collectiblesData from "@/data/collectibles.json";
import locationsData from "@/data/map-locations.json";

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

export type MapLocation = {
  id: string;
  name: string;
  /** Percent from the left of the map (0-100). */
  x: number;
  /** Percent from the top of the map (0-100). */
  y: number;
};

export function getQuests(): Quest[] {
  return questsData as Quest[];
}

export function getCollectibles(): Collectible[] {
  return collectiblesData as Collectible[];
}

export function getMapLocations(): MapLocation[] {
  return locationsData as MapLocation[];
}
