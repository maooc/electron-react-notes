import { useState, useEffect, useCallback } from 'react';
import type { Note } from '../types/note';
import './NoteEditor.css';

interface NoteEditorProps {
  note: Note | null;
  onSave: (note: Note) => void;
}

export function NoteEditor({ note, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [note?.id, note]);

  const handleAutoSave = useCallback(() => {
    if (note) {
      onSave({
        ...note,
        title,
        content,
        updatedAt: Date.now(),
      });
    }
  }, [note, title, content, onSave]);

  useEffect(() => {
    const timeout = setTimeout(handleAutoSave, 500);
    return () => clearTimeout(timeout);
  }, [handleAutoSave]);

  if (!note) {
    return (
      <div className="note-editor empty">
        <div className="empty-editor">
          <p>选择一个笔记开始编辑</p>
          <p className="empty-hint">或创建一个新笔记</p>
        </div>
      </div>
    );
  }

  return (
    <div className="note-editor">
      <input
        type="text"
        className="note-title-input"
        placeholder="笔记标题..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="note-content-input"
        placeholder="在此输入笔记内容..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="editor-footer">
        <span className="save-status">自动保存中...</span>
      </div>
    </div>
  );
}
