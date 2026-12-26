import { useEffect } from "react";
import "./Sidebar.css";

interface SidebarProps {
  onClose: () => void;
}

function Sidebar({ onClose }: SidebarProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="sidebar-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <nav
        className="sidebar"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sidebar-header">
          <span className="sidebar-brand">Hawi K.</span>
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <ul className="sidebar-links">
          <li>
            <a href="#background" onClick={onClose}>
              About
            </a>
          </li>
          <li>
            <a href="#background" onClick={onClose}>
              Education
            </a>
          </li>
          <li>
            <a href="#projects" onClick={onClose}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={onClose}>
              Contact
            </a>
          </li>
        </ul>

        <a
          className="sidebar-connect"
          href="https://www.linkedin.com/in/hawi-ketema-bacha-24b86824b/"
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
        >
          Lets Connect
        </a>
      </nav>
    </div>
  );
}

export default Sidebar;
