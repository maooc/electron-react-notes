import { useState, useEffect, useCallback } from 'react';
import { TitleBar } from './components/TitleBar';
import { NoteList } from './components/NoteList';
import { NoteEditor } from './components/NoteEditor';
import type { Note } from './types/note';
import './App.css';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    const data = await window.electronAPI.getNotes() as Note[];
    setNotes(data.sort((a: Note, b: Note) => b.updatedAt - a.updatedAt));
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const saveNotesToFile = useCallback(async (updatedNotes: Note[]) => {
    await window.electronAPI.saveNotes(updatedNotes);
  }, []);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    setSelectedId(newNote.id);
    saveNotesToFile(updatedNotes);
  };

  const handleSaveNote = (updatedNote: Note) => {
    const updatedNotes = notes.map((n) =>
      n.id === updatedNote.id ? updatedNote : n
    );
    setNotes(updatedNotes);
    saveNotesToFile(updatedNotes);
  };

  const handleDeleteNote = (id: string) => {
    const updatedNotes = notes.filter((n) => n.id !== id);
    setNotes(updatedNotes);
    if (selectedId === id) {
      setSelectedId(null);
    }
    saveNotesToFile(updatedNotes);
  };

  const selectedNote = notes.find((n) => n.id === selectedId) || null;

  return (
    <div className="app">
      <TitleBar />
      <div className="main-container">
        <div className="sidebar">
          <div className="sidebar-header">
            <h2>我的笔记</h2>
            <button className="new-note-btn" onClick={handleCreateNote}>
              + 新建
            </button>
          </div>
          <NoteList
            notes={notes}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onDelete={handleDeleteNote}
          />
        </div>
        <div className="editor-container">
          <NoteEditor note={selectedNote} onSave={handleSaveNote} />
        </div>
      </div>
    </div>
  );
}

export default App;
