export type SaveData = {
  done: string[];
  gaveUp: string[];
  notes: Record<string, string>;
};

export const EMPTY_SAVE: SaveData = { done: [], gaveUp: [], notes: {} };

const COOKIE_NAME = "voidtracker-save";
const ONE_YEAR = 60 * 60 * 24 * 365; 
const MAX_COOKIE_SIZE = 4000; // characters the browser allows ~4096 per cookie

// React re-reads the save whenever it changes. These two keep track of that.
let lastCookie: string | undefined;
let lastSave: SaveData = EMPTY_SAVE;
const listeners = new Set<() => void>();

// Reads the save cookie. Returns an empty save if there isn't one. 
export function loadSave(): SaveData {
  const cookie = document.cookie
    .split("; ")
    .find((part) => part.startsWith(COOKIE_NAME + "="));

  // Same cookie, Returns the same object.
  if (cookie === lastCookie) return lastSave;
  lastCookie = cookie;

  try {
    lastSave = cookie
      ? { ...EMPTY_SAVE, ...JSON.parse(decodeURIComponent(cookie.slice(COOKIE_NAME.length + 1))) }
      : EMPTY_SAVE;
  } catch {
    // If the cookie was damaged somehow, it starts fresh instead of crashing.
    lastSave = EMPTY_SAVE;
  }
  return lastSave;
}


// Returns false if the save is too big to fit, so nothing was saved.
export function writeSave(data: SaveData): boolean {
  const json = encodeURIComponent(JSON.stringify(data));

  // The Browser only keeps cookies up to about 4 KB. A bigger one is silently
  // thrown away, checks first rather than losing the player's progress.
  if (json.length > MAX_COOKIE_SIZE) return false;

  document.cookie = `${COOKIE_NAME}=${json}; path=/; max-age=${ONE_YEAR}; SameSite=Lax`;
  listeners.forEach((tellReact) => tellReact());
  return true;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
