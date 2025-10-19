import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/Homepage';
import SemesterPage from './components/Semesterpage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 p-4 flex flex-col items-center">
        <div className="max-w-xl w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/semester/:id" element={<SemesterPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
