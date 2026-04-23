const NoteItem = ({ note, deleteNote, setEditingNote, index = 0 }) => {
    return (
        <div className="note-item" style={{ animationDelay: `${index * 0.1}s` }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>

            <div className="note-actions">
                <button className="btn-edit" onClick={() => setEditingNote(note)}>
                    Edit
                </button>

                <button className="btn-delete" onClick={() => deleteNote(note.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default NoteItem;