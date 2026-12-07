// No login or database. Load on visit, save after every change.
export type SaveData = {
  /** Objective ids the player marked done. */
  done: string[];
  /** Objective ids the player gave up on. */
  gaveUp: string[];
  /** Player notes, keyed by objective id. */
  notes: Record<string, string>;
};

export const EMPTY_SAVE: SaveData = { done: [], gaveUp: [], notes: {} };

export function loadSave(): SaveData {
  return EMPTY_SAVE;
}

export function writeSave(data: SaveData): void {
  void data;
}
