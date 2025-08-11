import React from "react";
import { useState } from "react";

function DocumentTabs() {
  const [activeTab, setActiveTab] = useState("text");

  return (
    <div className="document-tabs">
      <div
        className={`tab ${activeTab === "text" ? "active" : ""}`}
        onClick={() => setActiveTab("text")}
      >
        Text
      </div>
      <div
        className={`tab ${activeTab === "page" ? "active" : ""}`}
        onClick={() => setActiveTab("page")}
      >
        Page
      </div>
    </div>
  );
}

export default DocumentTabs;
