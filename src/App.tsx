import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Projects from "./components/Projects/Projects";
import Home from "./components/Home/Home.tsx";
import "./App.css";

function App() {
  return (
    <div className="portfolio-container">
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
