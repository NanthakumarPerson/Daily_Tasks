import "../App.css";

import Header from "../Components/Header";
import Button from "../Components/Button";
import TextInput from "../Components/TextInput";

import EmployeeList from "../Employee/EmployeeList";

import {
  SearchTitle,
  StatsTitle,
} from "../Typography/Typography";


import { HookLoader } from "../hooks/HookLoader";

function Code() {

  const {
    filteredEmployees,
    totalSalary,

    name,
    role,
    salary,
    search,

    setName,
    setRole,
    setSalary,
    setSearch,

    showForm,
    setShowForm,

    addEmployee,
    deleteEmployee,

    searchRef,

    employees,
  } = HookLoader();

  return (
      <div className="container">

   <div className="top-controls">

    <TextInput
      value={search}
      onChange={setSearch}
      placeholder="Search employee..."
      inputRef={searchRef}
    />

    <Button
      text="+ Add Employee"
      color="#39E75F"
      radius="20px"
      onClick={() =>
        setShowForm(prev => !prev)
      }
    />

</div>

<div
  className={
    showForm
      ? "form-container open"
      : "form-container"
  }
>

  <div className="form-card">

    <TextInput
      value={name}
      onChange={setName}
      placeholder="Employee Name"
    />

    <TextInput
      value={role}
      onChange={setRole}
      placeholder="Role"
    />

    <TextInput
      value={salary}
      onChange={setSalary}
      placeholder="Salary"
    />

    <Button
      text="Save Employee"
      color="#39E75F"
      onClick={addEmployee}
    />

  </div>

</div>
        <hr />

        <div className="stats">

          <StatsTitle
            text={
              `Total Employees: ${employees.length}`
            }
          />

          <StatsTitle
            text={
              `Total Salary: ₹${totalSalary}`
            }
          />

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
  );
}

export default Code;