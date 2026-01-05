import { useContext, useRef } from "react";
import { EmployeeContext } from "../context/EmployeeContext";
import { useReactToPrint } from "react-to-print";

export default function EmployeeTable({ onEdit }) {
  const { employees, setEmployees } = useContext(EmployeeContext);
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  if (employees.length === 0) {
    return <p>No employees found.</p>;
  }

  return (
    <>
      <button onClick={handlePrint}>Print Employee List</button>

      <table ref={printRef}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Profile</th>
            <th>Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>
                {emp.image && (
                  <img
                    src={emp.image}
                    alt={`${emp.name} profile`}
                    width="40"
                    height="40"
                  />
                )}
              </td>
              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.dob}</td>
              <td>{emp.state}</td>
              <td>{emp.active ? "Active" : "Inactive"}</td>
              <td>
                <button onClick={() => onEdit(emp)}>Edit</button>
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
