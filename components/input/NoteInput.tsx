"use client";

// A note the player can write under an achievement. Saving an empty note deletes it.
import { useState } from "react";
import { useSave } from "@/components/SaveProvider";

export default function NoteInput({ id }: { id: string }) {
  const { getNote, setNote } = useSave();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  if (editing) {
    return (
      <div className="flex flex-col gap-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={300}
          className="rounded border border-zinc-700 bg-zinc-900 p-2 text-sm"
        />
        <button
          onClick={() => {
            setNote(id, draft);
            setEditing(false);
          }}
          className="self-start rounded bg-blue-600 px-3 py-1 text-sm text-white"
        >
          Save
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {getNote(id) && <p className="text-sm text-zinc-300">📝 {getNote(id)}</p>}
      <button
        onClick={() => {
          setDraft(getNote(id));
          setEditing(true);
        }}
        className="self-start rounded border border-blue-600 px-3 py-1 text-sm text-blue-400"
      >
        {getNote(id) ? "Edit note" : "Add note"}
      </button>
    </div>
  );
}
