
import { useState } from 'react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import './App.css';

function App() {

  const [employees, setEmployees] = useState([
    { name: "Vasanth", age: 21, department: "CSE", salary: 50000 },
    { name: "Rahul", age: 22, department: "ECE", salary: 48000 },
    { name: "Priya", age: 20, department: "CSE", salary: 52000 }
  ]);

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  function handleFileChange(event) {
    setFile(event.target.files[0]);
    setMessage("");
  }

  async function handleUpload() {

    if (!file) {
      setMessage("Please select a CSV file first");
      return;
    }

    try {
      const text = await file.text();

      const rows = text.trim().split(/\r?\n/);

      const headers = rows[0]
        .replace(/^\uFEFF/, "")
        .split(",")
        .map(header => header.trim().toLowerCase());

      const nameIndex = headers.indexOf("name");
      const ageIndex = headers.indexOf("age");
      const departmentIndex = headers.indexOf("department");
      const salaryIndex = headers.indexOf("salary");

      if (
        nameIndex === -1 ||
        ageIndex === -1 ||
        departmentIndex === -1 ||
        salaryIndex === -1
      ) {
        setMessage("CSV must contain Name, Age, Department and Salary columns");
        return;
      }

      const uploadedEmployees = rows.slice(1)
        .filter(row => row.trim() !== "")
        .map(row => {

          const values = row.split(",");

          return {
            name: values[nameIndex]?.trim(),
            age: Number(values[ageIndex]),
            department: values[departmentIndex]?.trim(),
            salary: Number(values[salaryIndex])
          };

        });

      if (
        uploadedEmployees.length === 0 ||
        uploadedEmployees.some(employee =>
          !employee.name ||
          !employee.department ||
          !Number.isFinite(employee.age) ||
          !Number.isFinite(employee.salary)
        )
      ) {
        setMessage("Please check your CSV data");
        return;
      }

      setEmployees(uploadedEmployees);
      setMessage("CSV uploaded successfully!");

    } catch (error) {
      setMessage("Unable to read the CSV file");
    }
  }

  return (
    <div className="container">

      <h1>Welcome to Data Analyzer</h1>

      <div className="upload-section">

        <h2>Upload CSV File</h2>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
        />

        <button onClick={handleUpload}>
          Upload
        </button>

        <p>{message}</p>

      </div>

      <div className="table-section">

        <h2>Data Preview</h2>

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>

            {employees.map((employee, index) => (

              <tr key={index}>
                <td>{employee.name}</td>
                <td>{employee.age}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="chart-section">

        <h2>Employee Salary Analysis</h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={employees}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="salary" fill="#3B82F6" />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default App;
