import React from 'react';

const DocumentHeader = ({ editorTitle }) => {
  return (
    <header className="document-header">
      <h1>{editorTitle}</h1>
    </header>
  );
};

export default DocumentHeader;