import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import documentPages from "../documentPages";
import { useEffect } from "react";

function DocumentContent({
  currentPage,
  scrollRef,
  editorId,
  setEditorInstance,
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: documentPages[currentPage - 1].content,
  });

  useEffect(() => {
    if (setEditorInstance) setEditorInstance(editor);
    // Update content when page changes
    if (editor)
      editor.commands.setContent(documentPages[currentPage - 1].content);
  }, [editor, currentPage, setEditorInstance]);

  // return (
  //   <div className="content-area" ref={scrollRef}>
  //     <textarea
  //       className="document-editor"
  //       value={editorContent}
  //       onChange={(e) => setEditorContent(e.target.value)}
  //       readOnly={false}
  //       placeholder="Start editing your document here..."
  //     />
  //   </div>
  // );

  return (
    <div
      className="content-area"
      style={{ display: "flex", justifyContent: "center" }}
    >
      <div
        style={{
          width: "794px",
          // height: "1123px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
          border: "1px solid #e2e8f0",
          padding: "32px",
          fontSize: "16px",
          lineHeight: "1.6",
          overflow: "auto",
          color: "rebeccapurple",
        }}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

export default DocumentContent;
