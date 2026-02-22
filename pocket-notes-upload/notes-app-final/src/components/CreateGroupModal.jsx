import React, { useState } from "react";
import "../styles/modal.css";

function CreateGroupModal({ closeModal, addGroup }) {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("#000000"); 
  const colors = [
    { name: "Black", code: "#000000" },
    { name: "White", code: "#ffffff" },
    { name: "Sky Blue", code: "#87CEEB" },
    { name: "Grey", code: "#808080" },
    { name: "Red", code: "#ff0000" },
    { name: "Yellow", code: "#ffff00" },
  ];

  const handleCreate = () => {
    if (!groupName.trim()) return;
    addGroup({ name: groupName, color: selectedColor });
    closeModal();
    setGroupName("");
    setSelectedColor("#000000");
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Create New Group</h2>

        {}
        <input
          type="text"
          placeholder="Group Name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

       {}   
        <div className="color-picker">
          {colors.map((color) => (
            <div
              key={color.code}
              className={`color-swatch ${
                selectedColor === color.code ? "selected" : ""
              }`}
              style={{ backgroundColor: color.code }}
              onClick={() => setSelectedColor(color.code)}
            />
          ))}
        </div>

        {}
        <button className="create-btn" onClick={handleCreate}>
          Create
        </button>

        {}
        <button className="close-btn" onClick={closeModal}>
          ✖
        </button>
      </div>
    </div>
  );
}

export default CreateGroupModal;