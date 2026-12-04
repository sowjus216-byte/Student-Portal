const courses = [
  { id: 1, title: "Data Structures", code: "CS201", credits: 4 },
  { id: 2, title: "Database Management", code: "CS301", credits: 3 },
  { id: 3, title: "Web Development", code: "CS305", credits: 4 },
  { id: 4, title: "Operating Systems", code: "CS302", credits: 3 },
];

export default function Courses() {
  return (
    <div>
      <h1>Available Courses</h1>
      <div className="grid">
        {courses.map((course) => (
          <div className="card" key={course.id}>
            <h3>{course.title}</h3>
            <p>Code: {course.code}</p>
            <p>Credits: {course.credits}</p>
          </div>
        ))}
      </div>
    </div>
  );
}