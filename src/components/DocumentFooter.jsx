import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function DocumentFooter({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="document-footer">
      <div className="page-info">900 characters</div>
      <div className="page-nav">
        <span className="page-count">Page</span>
        <button onClick={() => onPageChange(currentPage - 1)}>
          <ChevronLeft size={16} />
        </button>
        <input
          type="number"
          value={currentPage}
          onChange={(e) => onPageChange(Number(e.target.value))}
          min={1}
          max={totalPages}
        />
        {/* <span> of {totalPages} </span> */}
        <button onClick={() => onPageChange(currentPage + 1)}>
          <ChevronRight size={16} />
        </button>
        <span className="page-count">of {totalPages}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <span style={{ color: "#64748b", fontSize: "14px" }}>Ask Vettam</span>
        <button
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <ChevronRight size={16} color="#64748b" />
        </button>
      </div>
    </div>
  );
}

export default DocumentFooter;
