// All the inputs for one achievement: mark done, give up, and a note.
import MarkDoneButton from "./MarkDoneButton";
import GiveUpButton from "./GiveUpButton";
import NoteInput from "./NoteInput";

export default function ObjectiveControls({ id }: { id: string }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex gap-2">
        <MarkDoneButton id={id} />
        <GiveUpButton id={id} />
      </div>
      <NoteInput id={id} />
    </div>
  );
}
