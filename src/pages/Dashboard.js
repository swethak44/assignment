import { useContext, useState } from "react";
import { EmployeeContext } from "../context/EmployeeContext";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

export default function Dashboard() {
  const { employees, setEmployees } = useContext(EmployeeContext);
  const [edit, setEdit] = useState(null);

  const save = emp => {
    if (edit) {
      setEmployees(employees.map(e => e.id === emp.id ? emp : e));
      setEdit(null);
    } else {
      setEmployees([...employees, { ...emp, id: Date.now() }]);
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p style={{margin:"20px 0px 20px 0px"}}>Total Employees: {employees.length}</p>
      <EmployeeForm onSave={save} editing={edit} />
      <EmployeeTable onEdit={setEdit} />
    </div>
  );
}
