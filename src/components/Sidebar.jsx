import {
  Search,
  Globe,
  PenTool,
  Edit3,
  Bookmark,
  Settings,
  HelpCircle,
} from "lucide-react";

export default function Sidebar({ onNewChat }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">V</div>
        <span className="brand-name">Vettam.AI</span>
      </div>

      <button className="new-chat-btn" onClick={onNewChat}>
        New Chat
      </button>

      <div className="nav-section">
        <h3>Features</h3>
        <div className="nav-item">
          <Search />
          <span>Workspace</span>
        </div>
        <div className="nav-item">
          <Search />
          <span>Research</span>
        </div>
        <div className="nav-item">
          <Globe />
          <span>Translate</span>
        </div>
        <div className="nav-item">
          <PenTool />
          <span>Write</span>
        </div>
      </div>

      <div className="nav-section">
        <h3>Tools</h3>
        <div className="nav-item">
          <Edit3 />
          <span>Editor</span>
        </div>
        <div className="nav-item">
          <Bookmark />
          <span>Bookmarks</span>
        </div>
      </div>

      <div className="nav-section">
        <h3>Chat History</h3>
        <div
          style={{
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: "14px",
            padding: "8px 12px",
          }}
        >
          Today
        </div>
        <div
          style={{
            fontSize: "13px",
            padding: "4px 12px",
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          Lorem ipsum dolor sit amet consectetur.
        </div>
        <div
          style={{
            fontSize: "13px",
            padding: "4px 12px",
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          Lorem ipsum dolor sit amet consectetur.
        </div>
        <div
          style={{
            fontSize: "13px",
            padding: "4px 12px",
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          Lorem ipsum dolor sit amet consectetur.
        </div>
        <div
          style={{
            fontSize: "13px",
            padding: "8px 12px",
            color: "#7c3aed",
            cursor: "pointer",
          }}
        >
          View more
        </div>
      </div>

      <div className="user-profile">
        <div className="user-avatar">M</div>
        <div className="user-info">
          <div className="user-name">Michael Smith</div>
        </div>
        <div className="user-actions">
          <button>
            <Settings size={16} />
          </button>
          <button>
            <HelpCircle size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
