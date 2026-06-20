import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = {
      name,
      enrollment,
      branch,
      semester,
    };

    const oldStudents =
      JSON.parse(localStorage.getItem("students")) || [];

    oldStudents.push(student);

    localStorage.setItem(
      "students",
      JSON.stringify(oldStudents)
    );

    alert("Student Registered Successfully");

    setName("");
    setEnrollment("");
    setBranch("");
    setSemester("");
  };

  return (
    <div>
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enrollment Number"
          value={enrollment}
          onChange={(e) => setEnrollment(e.target.value)}
        />

        <input
          type="text"
          placeholder="Branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        />

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;