{/*
import React, { useEffect, useState } from 'react';

export default function SemesterList({ onSelectSemester }) {
  const [semesters, setSemesters] = useState([]);

  useEffect(() => {
    fetch('/api/semesters')
      .then(res => res.json())
      .then(setSemesters);
  }, []);

  return (
    <div className="max-w-md w-full mx-auto mb-4">
      <h2 className="text-lg md:text-xl font-bold mb-4">Semesters</h2>
      <ul className="space-y-2">
        {semesters.map(semester => (
          <li key={semester.id}>
            <button
              className="w-full text-left px-4 py-3 rounded bg-white shadow hover:bg-blue-100 font-semibold transition-colors"
              onClick={() => onSelectSemester(semester.id)}
            >
              {semester.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
*/}