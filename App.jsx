import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2>Student Portal</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Welcome to Student Portal</h1>

        <h2>Your Education, Your Future.</h2>

        <p>
          A simple and smart platform to manage your academic journey.
          Explore courses and stay connected.
        </p>

        <button>Get Started</button>
      </section>

      <section className="features" id="courses">

        <div className="card">
          <h3>Student Registration</h3>
          <p>Register your details easily.</p>
        </div>

        <div className="card">
          <h3>Courses</h3>
          <p>Explore available courses.</p>
        </div>

        <div className="card">
          <h3>Student Profile</h3>
          <p>Manage your academic information.</p>
        </div>

      </section>

      <footer id="contact">
        <p>© 2026 Student Portal | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;