import React, { useState } from 'react';
import NavBar from './components/NavBar.jsx';
import Home from './Home.jsx';
import Poetry from './Poetry.jsx';
import Fiction from './Fiction.jsx';
import About from './About.jsx';

export default function RDFletcherSite() {
  const [page, setPage] = useState('home');

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar setPage={setPage} />
      <main className="flex-grow">
        {page === 'home' && <Home />}
        {page === 'poetry' && <Poetry />}
        {page === 'fiction' && <Fiction />}
        {page === 'about' && <About />}
      </main>
      <footer className="bg-gray-800 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} R. D. Fletcher
      </footer>
    </div>
  );
}
