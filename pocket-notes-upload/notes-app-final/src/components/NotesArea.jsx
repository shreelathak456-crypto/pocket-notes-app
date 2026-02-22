import React, { useState } from "react";
import "../styles/notes.css";
import notesImage from "../assets/notes-illustration.png.jpg";
function NotesArea({ selectedGroup }) {
  const [message, setMessage] = useState("");
  const [notesList, setNotesList] = useState([
    {
      id: 1,
      text:
        "Another productivity way to use this tool is to begin a daily writing routine. One way is to generate a random paragraph with the intention to try to rewrite it while still keeping the original meaning.",
      date: new Date().toLocaleString(),
    },
  ]);

  if (!selectedGroup) {
    return (
      <div className="notes-area empty">
        <div className="notes-content">
          <img src={notesImage} alt="notes illustration" className="notes-image" />
          <h1>Pocket Notes</h1>
          <p>
            Send the message without keeping your phone online.
            <br />
            Use Pocket Notes on a mobile linked device and one mobile phone.
          </p>
        </div>
        <span className="encryption">🔒 end-to-end encrypted</span>
      </div>
    );
  }

  const handleSend = () => {
    if (!message.trim()) return;

    const newNote = {
      id: Date.now(),
      text: message,
      date: new Date().toLocaleString(),
    };

    setNotesList((prev) => [...prev, newNote]);
    setMessage(""); 
  };

  return (
    <div className="notes-area group">
      {}
      <div className="notes-list">
        {notesList.map((note) => (
          <div key={note.id} className="note-bubble">
            <p>{note.text}</p>
            <span className="note-date">{note.date}</span>
          </div>
        ))}
      </div>

      {}
      <div className="note-input">
        <textarea
          placeholder="Enter your text here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <button onClick={handleSend} disabled={!message.trim()}>
          →
        </button>
      </div>
    </div>
  );
}

export default NotesArea;