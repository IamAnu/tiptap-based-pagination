import {
  Bold,
  Italic,
  Strikethrough,
  Underline,
  Heading,
  List,
  ListOrdered,
} from "lucide-react";

function DocumentToolbar({ editor }) {
  if (!editor) return null;
  return (
    <div className="document-toolbar">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={editor.isActive("bold") ? "active" : ""}
      >
        <Bold size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={editor.isActive("italic") ? "active" : ""}
      >
        <Italic size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={editor.isActive("strike") ? "active" : ""}
      >
        <Strikethrough size={18} />
      </button>
      <button
        onClick={() =>
          editor.chain().focus().toggleUnderline({ level: 1 }).run()
        }
        className={editor.isActive("underline") ? "active" : ""}
      >
        <Underline size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive("heading", { level: 1 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">1</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive("heading", { level: 2 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">2</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive("heading", { level: 3 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">3</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive("heading", { level: 4 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">4</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive("heading", { level: 5 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">5</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive("heading", { level: 6 }) ? "active" : ""}
      >
        <Heading size={18} />
        <span className="heading-label">6</span>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={editor.isActive("bulletList") ? "active" : ""}
      >
        <List size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={editor.isActive("orderedList") ? "active" : ""}
      >
        <ListOrdered size={18} />
      </button>
    </div>
  );
}

export default DocumentToolbar;
