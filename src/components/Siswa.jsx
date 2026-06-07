function Siswa(props) {
  return (
    <p style={{ color: "var(--text-2)", fontSize: 14 }}>
      Halo, saya {props.nama} dari kelas {props.kelas}
    </p>
  );
}

export default Siswa;