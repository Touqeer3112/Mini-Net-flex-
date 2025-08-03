// // // import { Routes, Route } from 'react-router-dom';
// // // import Home from './pages/Home';
// // // import MovieDetail from './pages/MovieDetail';
// // // import Search from './pages/Search';
// // // import Navbar from './components/Navbar';
// // // import Footer from './components/Footer';
// // // import { MovieProvider } from './context/MovieContext';

// // // function App() {
// // //   return (
// // //     <MovieProvider>
// // //       <div className="flex flex-col min-h-screen bg-netflixDark text-white">
// // //         <Navbar />
// // //         <main className="flex-grow">
// // //           <Routes>
// // //             <Route path="/" element={<Home />} />
// // //             <Route path="/movie/:id" element={<MovieDetail />} />
// // //             <Route path="/search" element={<Search />} />
// // //           </Routes>
// // //         </main>
// // //         <Footer />
// // //       </div>
// // //     </MovieProvider>
// // //   );
// // // }

// // // export default App;

// // import React from 'react';
// // import { Routes, Route } from 'react-router-dom';
// // import Home from './pages/Home';
// // import MovieDetail from './pages/MovieDetail';
// // import Header from './components/Header';

// // const App = () => {
// //   return (
// //     <>
// //       <Header />
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/movie/:id" element={<MovieDetail />} />
// //       </Routes>
// //     </>
// //   );
// // };

// // export default App;
// import React, { useState } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Header from './components/Header';

// const App = () => {
//   const [token, setToken] = useState(localStorage.getItem('token'));

//   return (
//     <>
//       <Header token={token} setToken={setToken} />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/login"
//           element={token ? <Navigate to="/" /> : <Login setToken={setToken} />}
//         />
//         <Route
//           path="/signup"
//           element={token ? <Navigate to="/" /> : <Signup setToken={setToken} />}
//         />
//       </Routes>
//     </>
//   );
// };

// export default App;
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
  </Routes>
)

export default App
