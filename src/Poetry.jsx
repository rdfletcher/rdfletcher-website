import React from 'react';

export default function Poetry() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold mb-4">Selected Poems</h2>
      <div className="bg-gray-800 p-4 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-2">Singular</h3>
        <p className="italic text-gray-300">
          She was an audacious and mesmerizing mess,<br/>
          A perfect complement to my wandering distress,<br/>
          An incantation to our mutual caress,<br/>
          An exhilarating paean to our joyful excess.
        </p>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-2">Echo</h3>
        <p className="italic text-gray-300">
          A voice returns in recursive streams,<br/>
          Half-remembered, half a dream,<br/>
          It calls me inward, draws me near,<br/>
          A silence speaking, sharp and clear.
        </p>
      </div>
    </div>
  );
}
