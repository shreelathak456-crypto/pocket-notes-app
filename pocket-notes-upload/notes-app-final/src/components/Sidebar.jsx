import React from "react";
import "../styles/sidebar.css";

function Sidebar({ groups, selectedGroup, setSelectedGroup, openModal }) {
  return (
    <div className="sidebar">
      {}
      <h2 className="sidebar-title">Pocket Notes</h2>

      {}
      <div className="group-list">
        {groups.map((group) => {
          const initials = group.name
            .split(" ")
            .map((w) => w[0].toUpperCase())
            .join("");
          return (
            <div
              key={group.id}
              className={`group-item ${
                selectedGroup?.id === group.id ? "selected" : ""
              }`}
              onClick={() => setSelectedGroup(group)}
            >
              <div
                className="group-circle"
                style={{ backgroundColor: group.color }}
              >
                {initials}
              </div>
              <span>{group.name}</span>
            </div>
          );
        })}
      </div>

      {/* ----------------------------- */}
      {}
      {}
      <button className="add-btn" onClick={openModal}>
        +
      </button>
    </div>
  );
}

export default Sidebar;