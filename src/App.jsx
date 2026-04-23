import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const data = localStorage.getItem("notes");
    return data ? JSON.parse(data) : [];
  });

  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    setNotes([...notes, { ...note, id: Date.now() }]);
  };

  const updateNote = (updated) => {
    setNotes(notes.map((n) => (n.id === updated.id ? updated : n)));
    setEditingNote(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="title">📝 Notes App</h1>

      <NoteForm
        addNote={addNote}
        updateNote={updateNote}
        editingNote={editingNote}
      />

      <NoteList
        notes={notes}
        deleteNote={deleteNote}
        setEditingNote={setEditingNote}
      />
    </div>
  );
};

export default App;