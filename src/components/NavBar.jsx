import React from 'react';

export default function NavBar({ setPage }) {
  return (
    <nav className="bg-gray-800 shadow-md p-4 flex justify-center space-x-8">
      <button onClick={() => setPage('home')} className="hover:text-teal-400">Home</button>
      <button onClick={() => setPage('poetry')} className="hover:text-teal-400">Poetry</button>
      <button onClick={() => setPage('fiction')} className="hover:text-teal-400">Fiction</button>
      <button onClick={() => setPage('about')} className="hover:text-teal-400">About</button>
    </nav>
  );
}
