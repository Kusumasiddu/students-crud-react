import * as XLSX from "xlsx";
import "./App.css";
import React, { useState } from "react";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  const addOrUpdateStudent = () => {

    if (!name || !email || !age) {
      alert("All fields are required");
      alert("Student added successfully!");
      return;
    }

    const studentData = { name, email, age };

    if (editIndex !== null) {

      const updatedStudents = [...students];
      updatedStudents[editIndex] = studentData;
      alert("Student updated successfully!");
      setStudents(updatedStudents);
      setEditIndex(null);

    } else {

      setStudents([...students, studentData]);
      

    }

    setName("");
    setEmail("");
    setAge("");
  };

  const deleteStudent = (index) => {

  const confirmDelete = window.confirm("Are you sure you want to delete this student?");

  if (confirmDelete) {
    const updatedStudents = students.filter((_, i) => i !== index);
    setStudents(updatedStudents);
  }

};
  const editStudent = (index) => {

    const student = students[index];

    setName(student.name);
    setEmail(student.email);
    setAge(student.age);

    setEditIndex(index);

  };
  
  const downloadExcel = () => {

  const worksheet = XLSX.utils.json_to_sheet(students);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(workbook, "students.xlsx");

};


  return (
    <div style={{ padding: "20px" }}>

      <h2>Students CRUD Application</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button onClick={addOrUpdateStudent}>
        {editIndex !== null ? "Update Student" : "Add Student"}
      </button>

      <input type="text"
      placeholder="Search student..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
/>
     <button onClick={downloadExcel}>
     Download Excel
     </button>

      <table border="1" style={{ marginTop: "20px" }}>

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
<tbody>

{students
.filter((student) =>
student.name.toLowerCase().includes(search.toLowerCase())
)
.map((student, index) => (

<tr key={index}>
<td>{student.name}</td>
<td>{student.email}</td>
<td>{student.age}</td>

<td>
<button className="edit-btn" onClick={() => editStudent(index)}>
Edit
</button>

<button className="delete-btn" onClick={() => deleteStudent(index)}>
Delete
</button>
</td>

</tr>

))}

</tbody>

      </table>

    </div>
  );
}

export default App;
