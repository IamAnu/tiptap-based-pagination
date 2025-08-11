import React from "react";

const Sidebar = ({ onNewChat }) => {
  return (
    <div className="sidebar">
      <h2>Document Management</h2>
      <button onClick={onNewChat}>New Document</button>
      {/* Additional sidebar options can be added here */}
    </div>
  );
};

export default Sidebar;