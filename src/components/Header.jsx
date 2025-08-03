// import React from 'react';
// import { Link } from 'react-router-dom';

// const Header = () => {
//   return (
//     <header className="header">
//       <Link to="/" className="logo">MovieFlex</Link>
//     </header>
//   );
// };

// export default Header;
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ token, setToken }) => {
  const nav = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    nav('/login');
  };

  return (
    <header className="header">
      <Link to="/" className="logo">MovieFlex</Link>
      <div>
        {token ? (
          <button className="btn" onClick={handleLogout}>Logout</button>
        ) : (
          <>
            <Link className="btn" to="/login">Login</Link>
            <Link className="btn" to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
