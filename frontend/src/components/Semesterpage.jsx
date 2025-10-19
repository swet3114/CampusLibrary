import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function SemesterPage() {
  const { id } = useParams();
  const [currentFolderId, setCurrentFolderId] = useState(id);
  const [items, setItems] = useState([]);
  const [breadcrumb, setBreadcrumb] = useState([]);

  // Fetch folder contents for currentFolderId
  useEffect(() => {
    fetch(`/api/files?folderId=${currentFolderId}`)
      .then(res => res.json())
      .then(setItems);
  }, [currentFolderId]);

  // When user clicks a folder
  function handleFolderClick(folder) {
    setBreadcrumb([...breadcrumb, { id: currentFolderId, name: folder.name }]);
    setCurrentFolderId(folder.id);
  }

  // When user clicks Back
  function handleBack() {
    const newCrumb = breadcrumb.slice(0, -1);
    setBreadcrumb(newCrumb);
    setCurrentFolderId(newCrumb.length ? newCrumb[newCrumb.length - 1].id : id);
  }

  return (
    <div>
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">⬅ Back to Home</Link>
      <div className="mb-2 flex items-center text-sm">
        <button
          className="text-blue-600 underline mr-2 disabled:opacity-50"
          onClick={handleBack}
          disabled={breadcrumb.length === 0}
        >
          Back
        </button>
        <span className="text-gray-600">
          {breadcrumb.map((crumb, idx) => (
            <span key={crumb.id}>{' > '}{crumb.name}</span>
          ))}
        </span>
      </div>
      <h2 className="text-xl font-bold mb-4">Files & Folders</h2>
      <ul className="space-y-2">
        {items.map(item =>
          item.mimeType === 'application/vnd.google-apps.folder' ? (
            <li
              key={item.id}
              className="bg-gray-100 rounded px-4 py-2 font-semibold cursor-pointer hover:bg-blue-100"
              onClick={() => handleFolderClick(item)}
            >
              📁 {item.name}
            </li>
          ) : (
            <li key={item.id} className="bg-white rounded shadow-sm py-2 px-4 flex items-center justify-between">
              <span className="font-normal text-gray-800">{item.name}</span>
              <div className="flex space-x-2">
                {item.webViewLink && (
                  <a href={item.webViewLink} target="_blank" rel="noopener noreferrer"
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition">View</a>
                )}
                {item.webContentLink && (
                  <a href={item.webContentLink} target="_blank" rel="noopener noreferrer"
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition">Download</a>
                )}
              </div>
            </li>
          )
        )}
        {items.length === 0 && <li className="text-gray-400">(Empty folder)</li>}
      </ul>
    </div>
  );
}
