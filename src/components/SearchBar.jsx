// import React, { useState } from 'react';

// const SearchBar = ({ onSearch }) => {
//   const [term, setTerm] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSearch(term);
//   };

//   return (
//     <form className="search-bar" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         placeholder="Search movie..."
//         value={term}
//         onChange={(e) => setTerm(e.target.value)}
//       />
//       <button type="submit">Search</button>
//     </form>
//   );
// };

// export default SearchBar;
import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [q, setQ] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) onSearch(q);
  };

  return (
    <form onSubmit={submit} className="search-bar">
      <input
        placeholder="Search for a movie..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
