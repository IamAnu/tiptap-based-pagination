import React from "react";
import { FileText, MoreHorizontal } from "lucide-react";

function DocumentHeader({ editorTitle }) {
  return (
    <div className="document-header">
      <div className="document-title">
        <FileText size={16} />
        <h1>{editorTitle || documentContent.title}</h1>
        <span className="saved-indicator">Saved</span>
      </div>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <MoreHorizontal size={16} color="#64748b" />
        </button>
      </div>
    </div>
  );
}

export default DocumentHeader;
