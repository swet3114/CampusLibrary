{/*
import React, { useEffect, useState } from 'react';

export default function SubjectList({ semesterId, onSelectSubject }) {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (!semesterId) return;
    fetch(`/api/files?folderId=${semesterId}`)
      .then(res => res.json())
      .then(files => {
        // Filter only folders (subjects)
        setSubjects(files.filter(f => f.mimeType === 'application/vnd.google-apps.folder'));
      });
  }, [semesterId]);

  if (!semesterId) return null;

  return (
    <div>
      <h2>Subjects</h2>
      <ul>
        {subjects.map(subject => (
          <li key={subject.id}>
            <button onClick={() => onSelectSubject(subject.id)}>
              {subject.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
*/}