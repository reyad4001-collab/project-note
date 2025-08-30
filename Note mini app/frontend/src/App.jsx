import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/notes');
      setNotes(res.data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  const addOrUpdateNote = async () => {
    if (!title.trim() || !content.trim()) return;

    try {
      if (editId) {
        // Edit note
        const res = await axios.put(`http://localhost:5000/notes/${editId}`, {
          title,
          content,
        });
        setNotes(notes.map(note => (note._id === editId ? res.data : note)));
        setEditId(null);
      } else {
        // Add new note
        const res = await axios.post('http://localhost:5000/notes', {
          title,
          content,
        });
        setNotes([...notes, res.data]);
      }
      setTitle('');
      setContent('');
    } catch (err) {
      console.error('Error saving note:', err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/notes/${id}`);
      setNotes(notes.filter((note) => note._id !== id));
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  const startEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  return (
    <div className="page-container">
      <h2 className="outside-text">📝 Welcome to My Notes App 📝</h2>
      <p className="outside-subtext">Organize your thoughts efficiently!</p>
      <div className="app">
        <h1>📒 Notes</h1>

        <div className="todo-input">
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Enter content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ flex: 1 }}
          ></textarea>
          <button onClick={addOrUpdateNote}>
            {editId ? 'Update' : 'Add'}
          </button>
        </div>

        <ul className="todo-list">
          {notes.map((note) => (
            <li key={note._id}>
              <div>
                <strong>{note.title}</strong>: {note.content}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => startEdit(note)}>✏️ Edit</button>
                <button onClick={() => deleteNote(note._id)}>❌ Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
