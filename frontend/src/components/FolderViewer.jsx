{/*

import React, { useEffect, useState } from 'react';

export default function FolderViewer({ folderId }) {
  const [items, setItems] = useState([]);
  const [drillStack, setDrillStack] = useState([]); // Stack for breadcrumbs

  // Fetches items for the current folder
  useEffect(() => {
    if (!folderId) return;
    setDrillStack([]); // Reset stack when base folder changes
    fetch(`/api/files?folderId=${folderId}`)
      .then(res => res.json())
      .then(setItems);
  }, [folderId]);

  // Drill down when a subfolder is clicked
  function handleFolderClick(item) {
    setDrillStack([...drillStack, item]);
  }

  function handleBack() {
    const newStack = drillStack.slice(0, -1);
    setDrillStack(newStack);
    const newFolderId = newStack.length > 0 ? newStack[newStack.length - 1].id : folderId;
    fetch(`/api/files?folderId=${newFolderId}`)
      .then(res => res.json())
      .then(setItems);
  }

  // Get folderId of the current view
  const currentFolderId =
    drillStack.length > 0 ? drillStack[drillStack.length - 1].id : folderId;

  // Fetch when drillStack changes (for deep navigation)
  useEffect(() => {
    if (currentFolderId === folderId && drillStack.length === 0) return;
    fetch(`/api/files?folderId=${currentFolderId}`)
      .then(res => res.json())
      .then(setItems);
  }, [currentFolderId]);

  return (
    <div className="max-w-md w-full mx-auto mt-4 mb-6">
      
      {drillStack.length > 0 && (
        <div className="mb-2 flex items-center text-sm">
          <button
            className="text-blue-600 underline mr-2"
            onClick={handleBack}
          >
            ⬅️ Back
          </button>
          {drillStack.map((item, idx) => (
            <span key={item.id} className="text-gray-600">
              {' > '}
              {item.name}
            </span>
          ))}
        </div>
      )}
      <ul className="space-y-2">
        {items.map(item =>
          item.mimeType === 'application/vnd.google-apps.folder' ? (
            <li key={item.id}>
              <button
                className="w-full text-left px-4 py-3 rounded bg-gray-100 hover:bg-blue-100 font-semibold transition-colors"
                onClick={() => handleFolderClick(item)}
              >
                📁 {item.name}
              </button>
            </li>
          ) : (
            <li
              key={item.id}
              className="bg-white rounded shadow-sm py-2 px-4 flex flex-col"
            >
              <span className="font-normal text-gray-800">{item.name}</span>
              <div className="mt-1 flex space-x-4 text-blue-600 text-sm">
                {item.webViewLink && (
                  <a
                    href={item.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                  </a>
                )}
                {item.webContentLink && (
                  <a
                    href={item.webContentLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download
                  </a>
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
*/}