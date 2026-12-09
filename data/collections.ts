// Every completionist collection in one list. The completionist menu, each collection's
// page and the home page progress all read from here, so a new collection only needs a line below.
import { grubs } from "./collectibles/grubs";
import { charms } from "./collectibles/charms";
import { charmNotches } from "./collectibles/charmNotches";
import { maskShards } from "./collectibles/maskShards";
import { vesselFragments } from "./collectibles/vesselFragments";
import { paleOre } from "./collectibles/paleOre";
import { wanderersJournals } from "./collectibles/wanderersJournals";
import { hallownestSeals } from "./collectibles/hallownestSeals";
import { kingsIdols } from "./collectibles/kingsIdols";
import { arcaneEggs } from "./collectibles/arcaneEggs";

export type CollectionItem = {
  id: number;
  location: string;
  description: string;
  imageLink: string;
  /** Optional. Shown as the card's title instead of the location (charms use this). */
  name?: string;
};

export type Collection = {
  name: string;
  /** The folder name under app/completionist, e.g. "grubs" for /completionist/grubs. */
  slug: string;
  /** Saved ids are "<idPrefix>-<number>", e.g. "grub-1". Don't change these or saved progress is lost. */
  idPrefix: string;
  items: CollectionItem[];
};

export const collections: Collection[] = [
  { name: "Grubs", slug: "grubs", idPrefix: "grub", items: grubs },
  { name: "Charms", slug: "charms", idPrefix: "charm", items: charms },
  { name: "Charm Notches", slug: "charm-notches", idPrefix: "charmNotch", items: charmNotches },
  { name: "Mask Shards", slug: "mask-shards", idPrefix: "maskShard", items: maskShards },
  { name: "Vessel Fragments", slug: "vessel-fragments", idPrefix: "vesselFragment", items: vesselFragments },
  { name: "Pale Ore", slug: "pale-ore", idPrefix: "paleOre", items: paleOre },
  { name: "Wanderer's Journals", slug: "wanderers-journals", idPrefix: "wanderersJournal", items: wanderersJournals },
  { name: "Hallownest Seals", slug: "hallownest-seals", idPrefix: "hallownestSeal", items: hallownestSeals },
  { name: "King's Idols", slug: "kings-idols", idPrefix: "kingsIdol", items: kingsIdols },
  { name: "Arcane Eggs", slug: "arcane-eggs", idPrefix: "arcaneEgg", items: arcaneEggs },
];

// The id an item is saved under.
export const saveId = (collection: Collection, item: CollectionItem) => `${collection.idPrefix}-${item.id}`;

export function getCollection(slug: string): Collection {
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) throw new Error(`No collection called "${slug}" in data/collections.ts`);
  return collection;
}
