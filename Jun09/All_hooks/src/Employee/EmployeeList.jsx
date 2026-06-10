import EmployeeCard
from "./EmployeeCard";

function EmployeeList({
  employees,
  onDelete,
}) {

  if (
    employees.length === 0
  ) {
    return (
      <p>
        No Employees Found
      </p>
    );
  }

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