import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesArea from "./components/NotesArea";
import CreateGroupModal from "./components/CreateGroupModal"; 
import "./styles/sidebar.css";
import "./styles/notes.css";
import "./styles/modal.css";

function App() {
  const [groups, setGroups] = useState([
    { id: 1, name: "My Notes", color: "#16008b" },
    { id: 2, name: "Personal Group", color: "#ff5733" },
    { id: 3, name: "JavaScript", color: "#f1c40f" },
    { id: 4, name: "HTML", color: "#e67e22" },
    { id: 5, name: "CSS Notes", color: "#2980b9" },
    { id: 6, name: "Skill Notes", color: "#27ae60" },
    { id: 7, name: "Python Notes", color: "#8e44ad" },
  ]);

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addGroup = (newGroup) => {
    const id = groups.length + 1;
    setGroups([...groups, { id, ...newGroup }]);
  };

  return (
    <div className="app">
      <Sidebar
        groups={groups}
        selectedGroup={selectedGroup}
        setSelectedGroup={setSelectedGroup}
        openModal={() => setIsModalOpen(true)} 
      />

      <NotesArea selectedGroup={selectedGroup} />

      {isModalOpen && (
        <CreateGroupModal
          closeModal={() => setIsModalOpen(false)}
          addGroup={addGroup}
        />
      )}
    </div>
  );
}

export default App;