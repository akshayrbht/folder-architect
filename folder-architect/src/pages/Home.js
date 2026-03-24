import React, { useState } from "react";

function Home() {
  const [files, setFiles] = useState([
    "Document1.txt",
    "Report.pdf",
    "Image.png",
    "Notes.docx",
  ]);
  const [actionMessage, setActionMessage] = useState("");

  const handleCopy = (fileName) => {
    setActionMessage(`Preparing to copy ${fileName}...`);
    setTimeout(() => {
      setActionMessage(`${fileName} copied successfully!`);
    }, 3000); // 3-second delay
  };

  const handleCut = (fileName) => {
    setActionMessage(`Preparing to cut ${fileName}...`);
    setTimeout(() => {
      setActionMessage(`${fileName} cut successfully!`);
      setFiles(files.filter((f) => f !== fileName)); // remove after cut
    }, 3000);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Folder Architect</h1>
      <ul>
        {files.map((file) => (
          <li key={file} style={{ marginBottom: "8px" }}>
            {file}{" "}
            <button onClick={() => handleCopy(file)} style={{ marginRight: "5px" }}>
              Copy
            </button>
            <button onClick={() => handleCut(file)}>Cut</button>
          </li>
        ))}
      </ul>
      {actionMessage && <p style={{ color: "green" }}>{actionMessage}</p>}
    </div>
  );
}

export default Home;