"use client";

// Shares the save with every page. Any component can call useSave() to check progress or change it.
import { createContext, useContext, useSyncExternalStore } from "react";
import { EMPTY_SAVE, loadSave, subscribe, writeSave, type SaveData } from "@/lib/save";

type SaveTools = 
{
  isDone: (id: string) => boolean;
  toggleDone: (id: string) => void;
  isGivenUp: (id: string) => boolean;
  toggleGiveUp: (id: string) => void;
  getNote: (id: string) => string;
  setNote: (id: string, text: string) => void;
  resetAll: () => void;
};

const SaveContext = createContext<SaveTools | null>(null);

export default function SaveProvider({ children }: { children: React.ReactNode }) {
  // Reads the save from the cookie, and re-renders whenever it changes.
  const save = useSyncExternalStore(subscribe, loadSave, () => EMPTY_SAVE);

  // Every change goes through here, so it is saved straight away.
  function update(change: (current: SaveData) => SaveData) {
    const saved = writeSave(change(loadSave()));
    if (!saved) 
    {
      alert("Couldn't save: your notes are too long to fit. Shorten or delete some notes and try again.");
    }
  }

  const tools: SaveTools = 
  {
    isDone: (id) => save.done.includes(id),
    isGivenUp: (id) => save.gaveUp.includes(id),
    getNote: (id) => save.notes[id] ?? "",

    // Done and given up can't both be true, so each one clears the other.
    toggleDone: (id) =>
      update((current) => 
      ({
        ...current,
        done: current.done.includes(id) ? current.done.filter((x) => x !== id) : [...current.done, id],
        gaveUp: current.gaveUp.filter((x) => x !== id),
      })),

    toggleGiveUp: (id) =>
      update((current) => 
      ({
        ...current,
        gaveUp: current.gaveUp.includes(id) ? current.gaveUp.filter((x) => x !== id) : [...current.gaveUp, id],
        done: current.done.filter((x) => x !== id),
      })),

    setNote: (id, text) =>
      update((current) => 
      {
        const notes = { ...current.notes };
        if (text.trim() === "") delete notes[id];
        else notes[id] = text;
        return { ...current, notes };
      }),

    // Wipes all progress and notes. Ask the player to confirm before.
    resetAll: () => update(() => EMPTY_SAVE),
  };

  return <SaveContext.Provider value={tools}>{children}</SaveContext.Provider>;
}

export function useSave(): SaveTools {
  const tools = useContext(SaveContext);
  if (!tools) throw new Error("useSave() only works inside <SaveProvider>");
  return tools;
}
