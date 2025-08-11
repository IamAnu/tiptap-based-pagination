import { useState, useRef } from "react";
import Sidebar from "./components/Sidebar";
import DocumentHeader from "./components/DocumentHeader";
import DocumentTabs from "./components/DocumentTabs";
import DocumentToolbar from "./components/DocumentToolbar";
import DocumentContent from "./components/DocumentContent";
import DocumentFooter from "./components/DocumentFooter";
import RightSidebar from "./components/RightSidebar";
import documentPages from "./documentPages";

const documentContent = {
  title: "Olga Tellis v. Bombay Municipal Corporation (1985).docx",
};

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [editors, setEditors] = useState([
    {
      id: 1,
      title: "Olga Tellis v. Bombay Municipal Corporation (1985).docx",
      active: true,
    },
  ]);
  const [currentEditor, setCurrentEditor] = useState(1);
  const scrollRef = useRef(null);
  const [editorInstance, setEditorInstance] = useState(null);

  const handleNewChat = () => {
    const newEditor = {
      id: Date.now(),
      title: `Untitled Document ${editors.length}`,
      active: false,
    };
    setEditors([...editors, newEditor]);
    setCurrentEditor(newEditor.id);
    // Reset to first page for new document
    setCurrentPage(1);
    alert(`New editor created: ${newEditor.title}`);
  };

  const handlePageSelect = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to the specific page in the editor
    if (scrollRef.current) {
      const pageHeight = scrollRef.current.scrollHeight / documentPages.length;
      const scrollPosition = (pageNumber - 1) * pageHeight;
      scrollRef.current.scrollTop = scrollPosition;
    }
  };

  const handlePageNavigation = (newPage) => {
    const totalPages = documentPages.length;
    if (newPage >= 1 && newPage <= totalPages) {
      handlePageSelect(newPage);
    }
  };

  const activeEditor =
    editors.find((editor) => editor.id === currentEditor) || editors[0];

  return (
    <div className="app">
      <Sidebar onNewChat={handleNewChat} />
      <div className="main-content">
        <DocumentHeader editorTitle={activeEditor.title} />
        <DocumentTabs />
        <DocumentToolbar editor={editorInstance} />
        <div className="document-content">
          <DocumentContent
            currentPage={currentPage}
            // scrollRef={scrollRef}
            editorId={currentEditor}
            setEditorInstance={setEditorInstance}
            documentPages={documentPages}
          />
        </div>
        <DocumentFooter
          currentPage={currentPage}
          totalPages={documentPages.length}
          onPageChange={handlePageNavigation}
        />
      </div>
      <RightSidebar currentPage={currentPage} onPageSelect={handlePageSelect} />
    </div>
  );
}

export default App;
