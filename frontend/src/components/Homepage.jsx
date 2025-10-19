import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const [semesters, setSemesters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/semesters')
      .then(res => res.json())
      .then(setSemesters);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-center mb-8">Campus Library</h1>
      <div className="grid gap-6">
        {semesters.map(semester => (
          <div key={semester.id} className="bg-white rounded shadow p-4 flex flex-col items-start">
            <div className="font-semibold mb-2">{semester.name}</div>
            <button
              className="mt-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              onClick={() => navigate(`/semester/${semester.id}`)}
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
