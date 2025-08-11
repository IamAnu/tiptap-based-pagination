import { useState } from "react";
import documentPages from "../documentPages";
function RightSidebar({ currentPage, onPageSelect }) {
  const [activeTab, setActiveTab] = useState("thumbnail");

  const handleThumbnailClick = (pageNumber) => {
    onPageSelect(pageNumber);
  };

  return (
    <div className="right-sidebar">
      <div className="right-sidebar-tabs">
        {/* right side header content |thumbnail | Index | Search | */}
        <div
          className={`right-tab ${activeTab === "thumbnail" ? "active" : ""}`}
          onClick={() => setActiveTab("thumbnail")}
        >
          Thumbnail
        </div>
        <div
          className={`right-tab ${activeTab === "index" ? "active" : ""}`}
          onClick={() => setActiveTab("index")}
        >
          Index
        </div>
        <div
          className={`right-tab ${activeTab === "search" ? "active" : ""}`}
          onClick={() => setActiveTab("search")}
        >
          Search
        </div>
      </div>

      {activeTab === "thumbnail" && (
        <div className="thumbnails">
          {documentPages.map((page, index) => (
            <div
              key={page.id}
              className={`thumbnail ${currentPage === page.id ? "active" : ""}`}
              onClick={() => handleThumbnailClick(page.id)}
            >
              <div className="thumbnail-content">
                PDF
                <br />
                Page {page.id}
                <br />
                {page.content.slice(0, 80)}...
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "index" && (
        <div style={{ padding: "16px", fontSize: "12px", color: "#64748b" }}>
          <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
            Document Index
          </div>
          {documentPages.map((page) => (
            <div
              key={page.id}
              style={{
                padding: "4px 0",
                cursor: "pointer",
                color: currentPage === page.id ? "#7c3aed" : "#64748b",
              }}
              onClick={() => handleThumbnailClick(page.id)}
            >
              Page {page.id}
            </div>
          ))}
        </div>
      )}

      {activeTab === "search" && (
        <div style={{ padding: "16px" }}>
          <input
            type="text"
            placeholder="Search document..."
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #e2e8f0",
              borderRadius: "4px",
              fontSize: "12px",
            }}
          />
          <div
            style={{ marginTop: "12px", fontSize: "12px", color: "#64748b" }}
          >
            Enter search terms to find content in the document...
          </div>
        </div>
      )}
    </div>
  );
}

export default RightSidebar;
