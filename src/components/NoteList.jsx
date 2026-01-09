import NoteItem from "./NoteItem";

function NoteList({ notes, onDelete }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Notes</h2>
      <div className="space-y-3">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export default NoteList;
