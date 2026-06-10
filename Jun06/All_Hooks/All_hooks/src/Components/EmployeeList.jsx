import EmployeeCard from "./EmployeeCard";

function EmployeeList({
  employees,
  onDelete,
}) {
  return (
    <>
      {employees.map(
        (employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onDelete={onDelete}
          />
        )
      )}
    </>
  );
}

export default EmployeeList;