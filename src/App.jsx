import { useState } from 'react'
import './App.css'
import AboutMe from './AboutMe'
import Projects from './Projects'
import ContactMe from './ContactMe'

export default function App() {
  return (
    <>
      {/* Navigation Bar */}
      <div className="my-header">
        <h1>IAZELLE'S PORTFOLIO</h1>
        <div className="btn-group" role="group">
          <button type="button" className="btn my-button" onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>ABOUT ME</button>
          <button type="button" className="btn my-button" onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}>PROJECTS</button>
          <button type="button" className="btn my-button" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>CONTACT ME</button>
        </div>
      </div>

      <div className="my-space" />

      {/* Welcome Text */}
      <div>
        <h1 style={{
          fontWeight: "bold",
          textAlign: "center",
          fontSize: "100px",
          textShadow: "3px 3px rgb(0, 0, 0)",
        }}>
          <u>WELCOME!</u>
        </h1>
      </div>

      <div className="my-space" />

      <div id="about"><AboutMe/></div>
      <div id="projects"><Projects/></div>
      <div id="contact"><ContactMe/></div>

      <div className="my-space" />
    </>
  );
}

