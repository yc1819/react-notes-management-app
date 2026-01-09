function NoteItem({ note, onDelete }) {
  return (
    <div className="border rounded p-3 flex justify-between items-start">
      <div>
        <h3 className="font-medium">{note.title}</h3>
        {note.description && (
          <p className="text-sm text-gray-600">{note.description}</p>
        )}
      </div>

      <button
        onClick={() => onDelete(note.id)}
        className="text-red-500 text-sm"
      >
        Delete
      </button>
    </div>
  );
}

export default NoteItem;
