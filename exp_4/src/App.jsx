<<<<<<< HEAD
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BlogList from './components/BlogList.jsx';
import BlogPost from './components/BlogPost.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import './styles.css';
=======
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import About from "./pages/About";
import PostDetails from "./pages/PostDetails";
import Navbar from "./components/Navbar";
>>>>>>> e3f85397d0ce9dd37d0b006835813dd748fa0ab0

function App() {
  return (
    <Router>
<<<<<<< HEAD
      <div className="app">
        <header className="header">
          <nav className="nav">
            <Link to="/" className="nav-brand">Simple Blog</Link>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>
        
        <main className="main">
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/post/:id" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <footer className="footer">
          <p>&copy; 2026 Simple Blog. All rights reserved.</p>
        </footer>
      </div>
=======
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/post/:id" element={<PostDetails />} />
      </Routes>
>>>>>>> e3f85397d0ce9dd37d0b006835813dd748fa0ab0
    </Router>
  );
}

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> e3f85397d0ce9dd37d0b006835813dd748fa0ab0
