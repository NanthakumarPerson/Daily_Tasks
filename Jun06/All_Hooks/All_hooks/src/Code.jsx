import "./App.css";

import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";

import Header from "./components/Header";
import Button from "./components/Button";
import TextInput from "./components/TextInput";
import EmployeeList from "./components/EmployeeList";

function Dashboard() {
  const [employees, setEmployees] =
    useState([]);

  const [name, setName] =
    useState("");

  const [role, setRole] =
    useState("");

  const [salary, setSalary] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const searchRef = useRef(null);

  // Auto focus search input

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  // Load Local Storage

  useEffect(() => {
    const storedEmployees =
      localStorage.getItem(
        "employees"
      );

    if (storedEmployees) {
      setEmployees(
        JSON.parse(
          storedEmployees
        )
      );
    }
  }, []);

  // Save Local Storage

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(
        employees
      )
    );
  }, [employees]);

  // Add Employee

  const addEmployee =
    useCallback(() => {
      if (!name ||!role ||!salary) {
        return;
      }

      const newEmployee = {
        id: Date.now(),
        name,
        role,
        salary:
          Number(salary),
      };

      setEmployees((prev) => [
        ...prev,
        newEmployee,
      ]);

      setName("");
      setRole("");
      setSalary("");

      setShowForm(false);
    }, [
      name,
      role,
      salary,
    ]);

  // Delete Employee

  const deleteEmployee =
    useCallback((id) => {
      setEmployees((prev) =>
        prev.filter(
          (employee) =>
            employee.id !== id
        )
      );
    }, []);

  // Search Employee

  const filteredEmployees =
    useMemo(() => {
      return employees.filter(
        (employee) =>
          employee.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }, [
      employees,
      search,
    ]);

  // Total Salary

  const totalSalary =
    useMemo(() => {
      return employees.reduce((total,employee) => total + employee.salary,0);
    }, [employees]);

  return (
    <>
      <Header />

      <div className="container">
        <h2>
          Search Employee
        </h2>

        <TextInput
          value={search}
          onChange={
            setSearch
          }
          placeholder="Search employee..."
          inputRef={
            searchRef
          }
        />

        <hr />

        <Button
          text="Add Employee"
          color="#39E75F"
          onClick={() => setShowForm(prev => !prev)}
          
        />

        {showForm && (
          <>
            <TextInput
              value={name}
              onChange={
                setName
              }
              placeholder="Employee Name"
            />

            <TextInput
              value={role}
              onChange={
                setRole
              }
              placeholder="Role"
            />

            <TextInput
              value={salary}
              onChange={
                setSalary
              }
              placeholder="Salary"
              type="number"
            />

            <Button
              text="Save Employee"
              color="#80ee98"
              border-radius="12px"
              onClick={
                addEmployee
              }
            />
          </>
        )}

        <hr />

        <div className="stats">
          <h3>
            Total Employees:
            {employees.length}
          </h3>

          <h3>
            Total Salary:
            ₹{totalSalary}
          </h3>
        </div>

        <EmployeeList
          employees={
            filteredEmployees
          }
          onDelete={
            deleteEmployee
          }
        />
      </div>
    </>
  );
}

export default Dashboard;