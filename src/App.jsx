// Importing React library and Component class
import React, { Component } from 'react';
// Importing external CSS file to style the component
import './App.css';

class App extends Component {
  // The render method returns the JSX (UI structure) to be displayed
  render() {
    return (
      <>
        {/* Header section containing a logo */}
        <header>
          <div className="logo">My Projects</div>
          {/* .logo class styles the text to look like a bold site/project title */}
        </header>

        {/* Main content section displaying project cards in a horizontal grid */}
        <section className="projects-grid">
          {/* Each card displays an image and a label/title below it */}
          <div className="card">
            <img src="1.jpg" alt="Project One" />
            <label>Project One</label>
          </div>

          <div className="card">
            <img src="2.jpg" alt="Project Two" />
            <label>Project Two</label>
          </div>

          <div className="card">
            <img src="3.jpg" alt="Project Three" />
            <label>Project Three</label>
          </div>

          <div className="card">
            <img src="4.jpg" alt="Project Four" />
            <label>Project Four</label>
          </div>

          <div className="card">
            <img src="5.jpg" alt="Project Five" />
            <label>Project Five</label>
          </div>

          <div className="card">
            <img src="6.jpg" alt="Project Six" />
            <label>Project Six</label>
          </div>

          <div className="card">
            <img src="7.jpg" alt="Project Seven" />
            <label>Project Six</label>
          </div>

          <div className="card">
            <img src="8.jpg" alt="Project eight" />
            <label>Project Six</label>
          </div>

          <div className="card">
            <img src="9.jpg" alt="Project nine" />
            <label>Project Six</label>
          </div>
        </section>

        {/* Footer section with copyright notice */}
        <footer>
          Copyright © 2025. All rights reserved.
        </footer>
      </>
    );
  }
}

// Exporting the App component so it can be used in other parts of the application
export default App;