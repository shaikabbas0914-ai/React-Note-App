import NoteItem from "./NoteItem";

const NoteList = ({ notes, deleteNote, setEditingNote }) => {
    if (notes.length === 0) return <div className="empty-state">No notes yet. Add one above!</div>;

    return (
        <div className="note-list">
            {notes.map((note, index) => (
                <NoteItem
                    key={note.id}
                    note={note}
                    deleteNote={deleteNote}
                    setEditingNote={setEditingNote}
                    index={index}
                />
            ))}
        </div>
    );
};

export default NoteList;