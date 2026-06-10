import { memo } from "react";

import Bubble from "../components/Bubble";
import Button from "../components/Button";

function EmployeeCard({
  employee,
  onDelete,
}) {
  return (
    <div className="employee-card">

      <Bubble className="name-bubble">
        {employee.name}
      </Bubble>

      <div className="info-row">

        <Bubble className="details-bubble">

          <p>
            Role : {employee.role}
          </p>

          <p>
            Salary : ₹{employee.salary}
          </p>

        </Bubble>

        <Button
          text="Delete"
          color="#F73718"
          radius="12px"
          onClick={() =>
            onDelete(employee.id)
          }
        />

      </div>

    </div>
  );
}

export default memo(EmployeeCard);