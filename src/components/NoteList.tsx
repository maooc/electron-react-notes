import type { Note } from '../types/note';
import './NoteList.css';

interface NoteListProps {
  notes: Note[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteList({ notes, selectedId, onSelect, onDelete }: NoteListProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <div className="empty-state">
          <p>暂无笔记</p>
          <p className="empty-hint">点击上方按钮创建新笔记</p>
        </div>
      ) : (
        notes.map((note) => (
          <div
            key={note.id}
            className={`note-item ${selectedId === note.id ? 'selected' : ''}`}
            onClick={() => onSelect(note.id)}
          >
            <div className="note-item-content">
              <h3 className="note-item-title">
                {note.title || '无标题'}
              </h3>
              <p className="note-item-preview">
                {note.content.slice(0, 50) || '无内容'}
                {note.content.length > 50 ? '...' : ''}
              </p>
              <span className="note-item-date">
                {formatDate(note.updatedAt)}
              </span>
            </div>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              title="删除笔记"
            >
              🗑️
            </button>
          </div>
        ))
      )}
    </div>
  );
}
