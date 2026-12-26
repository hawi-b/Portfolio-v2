import { useState } from "react";
import profile from "../../assets/profile.jpg";
import Sidebar from "../Sidebar";
import "./Home.css";

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="home">
      <header className="header">
        <div className="header-spacer" aria-hidden="true" />

        <nav className="navbar" aria-label="Primary">
          <span>
            <a href="#background">About</a>
          </span>
          <span>
            <a href="#background">Education</a>
          </span>
          <span>
            <a href="#projects">Projects</a>
          </span>
          <span>
            <a href="#contact">Contact</a>
          </span>
          <button
            type="button"
            className="toggle"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <i className="fa-solid fa-bars" aria-hidden="true"></i>
          </button>
        </nav>

        <div className="btn">
          <a
            className="connects"
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            Lets Connect
          </a>
        </div>
      </header>

      {isSidebarOpen && <Sidebar onClose={() => setIsSidebarOpen(false)} />}

      <div className="home-details">
        <div className="profile">
          <h1>Hi, I&apos;m</h1>
          <h1 className="name">Hawi K. Bacha</h1>
          <div className="profile-contents">
            <p className="title">
              Junior Software Developer in <strong>Jimma, Ethiopia</strong>
            </p>
            <p className="desc">
              I design and develop modern SaaS web applications that help
              businesses scale faster using the latest technologies.
            </p>
          </div>
          <div className="extra">
            <a className="view" href="#projects">
              View my work
            </a>
            <a className="about" href="#background">
              About me
            </a>
          </div>
        </div>

        <div className="img">
          <img className="image" src={profile} alt="Profile" />
        </div>
      </div>
    </div>
  );
}

export default Home;
