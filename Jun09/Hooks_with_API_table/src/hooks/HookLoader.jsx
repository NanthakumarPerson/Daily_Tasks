import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";

export function HookLoader() {

  // STATES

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

  // REF

  const searchRef =
    useRef(null);

  // EFFECT 1
  // Focus Search Box

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // EFFECT 2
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

  // EFFECT 3
  // Save Local Storage

  useEffect(() => {

    localStorage.setItem(
      "employees",
      JSON.stringify(
        employees
      )
    );

  }, [employees]);

  // ADD EMPLOYEE
  // useCallback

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

      setEmployees(
        (prevEmployees) => [

          ...prevEmployees,

          newEmployee,

        ]
      );

      setName("");
      setRole("");
      setSalary("");

      setShowForm(false);

    }, [
      name,
      role,
      salary,
    ]);

  // DELETE EMPLOYEE
  // useCallback

  const deleteEmployee =
    useCallback((id) => {

      setEmployees(
        (prevEmployees) =>

          prevEmployees.filter(
            (employee) =>
              employee.id !== id
          )
      );

    }, []);

  // SEARCH
  // useMemo

  const filteredEmployees =
    useMemo(() => {

      return employees.filter(
        (employee) =>

          employee.name.toLowerCase().includes(search.toLowerCase())

      );

    }, [
      employees,
      search,
    ]);

  // TOTAL SALARY
  // useMemo

  const totalSalary =
    useMemo(() => {
      return employees.reduce(
        (
          total,
          employee
        ) =>

          total +
          employee.salary,

        0
      );

    }, [employees]);

  // RETURN EVERYTHING

  return {

    // State Values

    employees,
    name,
    role,
    salary,
    search,
    showForm,

    // State Setters

    setName,
    setRole,
    setSalary,
    setSearch,
    setShowForm,

    // Ref

    searchRef,

    // Memo Values

    filteredEmployees,
    totalSalary,

    // Functions

    addEmployee,
    deleteEmployee,

  };
}