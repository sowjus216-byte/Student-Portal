import { Link } from "react-router-dom";
import { useStudent } from "../context/StudentContext";

export default function StudentProfile() {
  const { student } = useStudent();

  if (!student) {
    return (
      <div className="card">
        <h1>No Profile Found</h1>
        <p>Please <Link to="/register">register</Link> first.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Student Profile</h1>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Phone:</strong> {student.phone}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Year:</strong> {student.year}</p>
    </div>
  );
}