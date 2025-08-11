import React from "react";

const DocumentContent = ({ currentPage, editorId, setEditorInstance, documentPages }) => {
  const pageContent = documentPages[currentPage - 1] || "";

  // This effect could be used to set the editor instance if needed
  React.useEffect(() => {
    // Logic to set the editor instance based on editorId
    // setEditorInstance(...);
  }, [editorId, setEditorInstance]);

  return (
    <div className="document-content">
      <h2>Page {currentPage}</h2>
      <div className="page-content">
        {pageContent}
      </div>
    </div>
  );
};

export default DocumentContent;