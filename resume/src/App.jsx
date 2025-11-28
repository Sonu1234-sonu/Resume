import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Certificate from "./components/pages/Certificate";
import Contact from "./components/pages/Contact";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Project from "./components/pages/Project";
import Education from "./components/pages/Education";

function App() {
  return (
    <>
      <BrowserRouter>
        <header>
          <Navbar />
        </header>

        <main className="d-flex" id="main">
          <Sidebar />
          <section className="w-100 h-100">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/education" element={<Education />} />
              <Route path="/certificate" element={<Certificate/>} />
              <Route path="/project" element={<Project/>} />
               <Route path="/contact" element={<Contact/>} />
            </Routes>
          </section>
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;