import webSekolah from "../assets/web sekolah.png";
import streamlit from "../assets/streamlit.png";
import webWisata from "../assets/web wisata.png";
import aplikasi from "../assets/aplikasi.png";

const PROJECTS = [
  {
    id: 1,
    title: "Website Sekolah",
    desc: "...",
    tags: ["HTML", "CSS", "JavaScript"],
    img: webSekolah,
  },
  {
    id: 2,
    title: "ML Prediksi Obesitas",
    desc: "...",
    tags: ["Python", "Streamlit"],
    img: streamlit,
  },
  {
    id: 3,
    title: "Website Info Pariwisata Indonesia",
    desc: "...",
    tags: ["HTML", "CSS", "JavaScript"],
    img: webWisata,
  },
  {
    id: 4,
    title: "Kalkulator Bangun Datar",
    desc: "...",
    tags: ["PHP", "CSS"],
    img: aplikasi,
  },
];

function Project() {
  return (
    <div className="page">
      <div className="container">
        <div className="proj-header animate-fade-up">
          <p className="section-label">My Projects</p>
          <h1 className="proj-title">Projects</h1>
          <p className="proj-lead">Kumpulan projek yang pernah saya buat.</p>
        </div>

        <div className="proj-grid animate-fade-up delay-1">
          {PROJECTS.map((p, i) => (
            <article key={p.id} className="proj-card" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="proj-img-wrap">
                <img
                  src={p.img}
                  alt={p.title}
                  className="proj-img"
                  onError={e => { e.currentTarget.style.display = "none"; }}
                />
                <div className="proj-img-placeholder">
                  <span>{p.title.charAt(0)}</span>
                </div>
              </div>

              <div className="proj-body">
                <h2 className="proj-card-title">{p.title}</h2>
                <p className="proj-card-desc">{p.desc}</p>
                <div className="proj-tags">
                  {p.tags.map(t => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Project;