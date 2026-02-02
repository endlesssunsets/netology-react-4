import { useState } from "react";
import "./App.css";
import Editor from "./components/Editor";
import Table from "./components/Table";
import { useEffect } from "react";

function App() {
  const [history, setHistory] = useState([]);
  const [editorMode, setEditorMode] = useState("create");
  const [editEntryIndex, setEditEntryIndex] = useState(0);

  useEffect(() => {
    if(editorMode == "edit") {
      setEditorMode("create");
    }
  }, [history]);

  return (
    <div className="main-content-row">
      <div className="main-content-column">
        <Editor
          history={history}
          editorMode={editorMode}
          editEntryIndex={editEntryIndex}
          setHistory={setHistory} />
        <Table
          history={history}
          setHistory={setHistory}
          setEditorMode={setEditorMode}
          setEditEntryIndex={setEditEntryIndex} />
      </div>
    </div>
  );
}

export default App
