import React, { useEffect, useState } from 'react';

export default function FileList({ subjectId }) {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (!subjectId) return;
    fetch(`/api/files?folderId=${subjectId}`)
      .then(res => res.json())
      .then(files => {
        // Filter out folders, keep actual files
        setFiles(files.filter(f => f.mimeType !== 'application/vnd.google-apps.folder'));
      });
  }, [subjectId]);

  if (!subjectId) return null;

  return (
    <div>
      <h2>Files</h2>
      <ul>
        {files.map(file => (
          <li key={file.id}>
            {file.name}
            {file.webViewLink && (
              <a href={file.webViewLink} target="_blank" rel="noopener noreferrer"> View </a>
            )}
            {file.webContentLink && (
              <a href={file.webContentLink} target="_blank" rel="noopener noreferrer"> Download </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
