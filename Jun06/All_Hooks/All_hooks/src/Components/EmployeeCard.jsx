import { memo } from "react";
import Button from "./Button";

function EmployeeCard({
  employee,
  onDelete,
}) {
  return (
    <div className="employee-card">

      <div className="name-bubble">
        {employee.name}
      </div>

      <div className="info-row">

        <div className="details-bubble">
          <p>{employee.role}</p>
          <p>₹{employee.salary}</p>
        </div>

        <button
          className="delete-btn"
          onClick={() =>
            onDelete(employee.id)
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}
export default memo(EmployeeCard);