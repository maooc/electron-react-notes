import './TitleBar.css';

export function TitleBar() {
  const handleMinimize = () => {
    window.electronAPI?.minimizeWindow();
  };

  const handleClose = () => {
    window.electronAPI?.closeWindow();
  };

  return (
    <div className="title-bar">
      <div className="title-bar-drag">
        <span className="app-title">📝 轻量笔记</span>
      </div>
      <div className="window-controls">
        <button className="window-btn minimize" onClick={handleMinimize} title="最小化">
          −
        </button>
        <button className="window-btn close" onClick={handleClose} title="关闭">
          ×
        </button>
      </div>
    </div>
  );
}
