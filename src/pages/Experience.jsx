import { useState, useEffect } from "react";

const JENIS_OPTS = [
  "Organisasi",
  "Kepanitiaan",
  "Lomba/Kompetisi",
  "Proyek",
  "Pelatihan",
  "Lainnya",
];

const JENIS_COLOR = {
  Organisasi: {
    bg: "rgba(99,102,241,0.12)",
    color: "#a5b4fc",
    border: "rgba(99,102,241,0.2)",
  },

  Kepanitiaan: {
    bg: "rgba(52,211,153,0.10)",
    color: "#6ee7b7",
    border: "rgba(52,211,153,0.2)",
  },

  "Lomba/Kompetisi": {
    bg: "rgba(251,191,36,0.10)",
    color: "#fde68a",
    border: "rgba(251,191,36,0.2)",
  },

  Proyek: {
    bg: "rgba(59,130,246,0.10)",
    color: "#93c5fd",
    border: "rgba(59,130,246,0.2)",
  },

  Pelatihan: {
    bg: "rgba(236,72,153,0.10)",
    color: "#f9a8d4",
    border: "rgba(236,72,153,0.2)",
  },

  Lainnya: {
    bg: "rgba(201,169,110,0.12)",
    color: "#e2c99a",
    border: "rgba(201,169,110,0.2)",
  },
};

function Experience() {
  const [jenis, setJenis] = useState("");
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [editId, setEditId] = useState(null);

  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("experience");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("experience", JSON.stringify(data));
  }, [data]);

  function reset() {
    setJenis("");
    setJudul("");
    setDeskripsi("");
    setEditId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!jenis || !judul || !deskripsi) {
      alert("Semua field harus diisi!");
      return;
    }

    if (editId) {
      setData((prev) =>
        prev.map((i) =>
          i.id === editId
            ? { ...i, jenis, judul, deskripsi }
            : i
        )
      );
    } else {
      setData((prev) => [
        ...prev,
        {
          id: Date.now(),
          jenis,
          judul,
          deskripsi,
        },
      ]);
    }

    reset();
  }

  function hapus(id) {
    setData((prev) => prev.filter((i) => i.id !== id));
  }

  function edit(id) {
    const item = data.find((i) => i.id === id);

    setJenis(item.jenis);
    setJudul(item.judul);
    setDeskripsi(item.deskripsi);

    setEditId(id);
  }

  return (
    <div className="page">
      <div className="container">

        <div className="exp-header animate-fade-up">
          <h1 className="exp-title">Experience</h1>
          <p className="exp-lead">Catat pengalaman hidup anda.</p>
        </div>

        <div className="exp-form-wrap animate-fade-up delay-1">
          <p className="exp-form-heading">
            {editId ? "Edit Entry" : "Add Experience"}
          </p>

          <form className="exp-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Jenis</label>

              <select
                className="form-select"
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
              >
                <option value="">Pilih jenis...</option>

                {JENIS_OPTS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Nama Kegiatan</label>

              <input
                className="form-input"
                type="text"
                placeholder="Nama pengalaman..."
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
              />
            </div>

            <div className="form-group form-group--full">
              <label>Deskripsi</label>

              <input
                className="form-input"
                type="text"
                placeholder="Deskripsi singkat..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
              />
            </div>

            <div className="exp-form-actions">

              <button type="submit" className="btn btn-primary">
                {editId ? "Update" : "Tambah"}
              </button>

              {editId && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={reset}
                >
                  Batal
                </button>
              )}

              {data.length > 0 && !editId && (
                <button
                  type="button"
                  className="btn btn-danger exp-delete-all"
                  onClick={() => {
                    if (confirm("Hapus semua data?")) {
                      setData([]);
                    }
                  }}
                >
                  Hapus Semua
                </button>
              )}

            </div>
          </form>
        </div>

        <div className="exp-list animate-fade-up delay-2">

          {data.length === 0 ? (
            <div className="exp-empty">
              <p>Belum ada data experience.</p>
              <span>Isi dengan experience anda.</span>
            </div>
          ) : (
            data.map((item) => {
              const c =
                JENIS_COLOR[item.jenis] ?? JENIS_COLOR.Lainnya;

              return (
                <div key={item.id} className="exp-card card">

                  <div className="exp-card-top">

                    <span
                      className="exp-jenis-badge"
                      style={{
                        background: c.bg,
                        color: c.color,
                        borderColor: c.border,
                      }}
                    >
                      {item.jenis}
                    </span>

                    <div className="exp-card-actions">

                      <button
                        className="btn btn-ghost btn--sm"
                        onClick={() => edit(item.id)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn--sm"
                        onClick={() => hapus(item.id)}
                      >
                        Hapus
                      </button>

                    </div>
                  </div>

                  <h3 className="exp-card-title">
                    {item.judul}
                  </h3>

                  <p className="exp-card-desc">
                    {item.deskripsi}
                  </p>

                </div>
              );
            })
          )}

        </div>

      </div>
    </div>
  );
}

export default Experience;