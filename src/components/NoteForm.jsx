import { useState } from "react";

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    onAdd({
      id: Date.now(),
      title,
      description,
    });

    setTitle("");
    setDescription("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setError("");
        }}
        className="w-full border rounded px-3 py-2 mb-2"
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-3"
      />

      <button
        type="submit"
        disabled={!title.trim()}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
      >
        Add Note
      </button>
    </form>
  );
}

export default NoteForm;
