import './App.css'
function App() {
  const students = [
    {
      name: "Ali Khan",
      course: "Web Development",
      age: 18,
      city: "Karachi"
    },
    {
      name: "Sara Ahmed",
      course: "Graphic Design",
      age: 20,
      city: "Lahore"
    },
    {
      name: "Ahmed Raza",
      course: "React JS",
      age: 19,
      city: "Islamabad"
    },
    {
      name: "Ayesha Malik",
      course: "Web Development",
      age: 21,
      city: "Karachi"
    }
  ]
  return (
    <>
      <div className="container">
        <h1>Student Directory</h1>
        <div className="student-container">
          {students.map((student, index) => (
            <div className="student-card" key={index}>
              <h2>{student.name}</h2>
              <p><strong>Course:</strong> {student.course}</p>
              <p><strong>Age:</strong> {student.age}</p>
              <p><strong>City:</strong> {student.city}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
