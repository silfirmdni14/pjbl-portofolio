function StudentCard({ nama, kelas }) {
  return (
    <div className="student-card">
      <div className="student-avatar">
        {nama?.charAt(0) ?? "?"}
      </div>
      <div className="student-info">
        <p className="student-name">{nama}</p>
        <p className="student-class">{kelas}</p>
      </div>
      <span className="student-status">Active</span>
    </div>
  );
}

export default StudentCard;