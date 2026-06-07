import { useNavigate } from "react-router-dom";
import silfiPhoto from "../assets/silfi.png";

const TECH = [
  "React.js",
  "JavaScript",
  "HTML5 & CSS",
  "MySQL",
  "PHP",
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <section className="hero-wrap animate-fade-up">

          {/* KIRI */}
          <div className="hero">
            <h1 className="hero-title">
              Hi, I'm <em>Silfi Dwi Ramadani</em>
            </h1>

            <p className="hero-desc">
              A student of Software Engineering who loves turning ideas
              into websites and digital projects.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/project")}
              >
                View Projects
              </button>

              <button
                className="btn btn-ghost"
                onClick={() => navigate("/about")}
              >
                About Me
              </button>
            </div>

            <div className="hero-tech">
              <p className="hero-tech-title">Tech Stack</p>

              <div className="tech-list">
                {TECH.map((tech) => (
                  <span key={tech} className="badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div> 
          </div>

          {/* KANAN */}
          <div className="hero-right">
            <div className="hero-photo-wrap">

              <img
                src={silfiPhoto}
                alt="Silfi"
                className="hero-photo"
              />

            </div>
          </div>

        </section>
      </div>
    </div>
  );
}

export default Home;