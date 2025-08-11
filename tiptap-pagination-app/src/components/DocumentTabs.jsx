import React from "react";

const DocumentTabs = ({ editors, currentEditor, setCurrentEditor }) => {
  return (
    <div className="document-tabs">
      {editors.map((editor) => (
        <div
          key={editor.id}
          className={`tab ${editor.id === currentEditor ? "active" : ""}`}
          onClick={() => setCurrentEditor(editor.id)}
        >
          {editor.title}
        </div>
      ))}
    </div>
  );
};

export default DocumentTabs;