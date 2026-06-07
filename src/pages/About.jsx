const SKILLS = [
  {
    cat: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Responsive UI"],
  },
  {
    cat: "Backend",
    items: [ "PHP", "MySQL", "REST API (basic)"],
  },
  {
    cat: "Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Vite"],
  },
];


function About() {
  return (
    <div className="page">
      <div className="container">

        {/* ABOUT HERO (SUDAH DIGABUNG PROFILE + STORY) */}
        <div className="about-hero animate-fade-up">

          <p className="section-label">About</p>

          <h1 className="about-title">Silfi Dwi Ramadani</h1>

          <p className="about-meta">
            XI RPL · SMKN 1 Purbalingga
          </p>

          <p className="about-role">
            Frontend Developer in Progress
          </p>

          <p className="about-lead">
            Saya adalah siswa kelas 11 jurusan RPL SMKN 1 Purbalingga yang sedang fokus mengembangkan kemampuan
            di bidang Web Development, terutama dalam membangun tampilan web yang modern, responsif, dan user-friendly.
          </p>

        </div>

        {/* SKILLS */}
        <div className="about-skills animate-fade-up delay-1">
          {SKILLS.map((s) => (
            <div key={s.cat} className="card skill-group">
              <p className="skill-cat">{s.cat}</p>

              <div className="skill-badges">
                {s.items.map((i) => (
                  <span key={i} className="badge">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default About;