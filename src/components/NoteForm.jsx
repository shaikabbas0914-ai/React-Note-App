import { useEffect, useState } from "react";

const NoteForm = ({ addNote, updateNote, editingNote }) => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
        }
    }, [editingNote]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !content) return alert("Fill all fields");

        const note = {
            title,
            content,
            id: editingNote ? editingNote.id : undefined,
        };

        if (editingNote) {
            updateNote(note);
        } else {
            addNote(note);
        }

        setTitle("");
        setContent("");
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Write note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit" className="btn-submit">
                {editingNote ? "Update Note" : "Add Note"}
            </button>
        </form>
    );
};

export default NoteForm;