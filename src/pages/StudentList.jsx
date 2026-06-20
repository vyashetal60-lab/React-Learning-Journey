function StudentList() {
  const students =
    JSON.parse(localStorage.getItem("students")) || [];

  return (
    <div className="page">
      <h1>Student List</h1>

      <h3>Total Registered Students: {students.length}</h3>

      {students.map((student, index) => (
        <div className="card" key={index}>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Enrollment:</b> {student.enrollment}</p>
          <p><b>Branch:</b> {student.branch}</p>
          <p><b>Semester:</b> {student.semester}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentList;