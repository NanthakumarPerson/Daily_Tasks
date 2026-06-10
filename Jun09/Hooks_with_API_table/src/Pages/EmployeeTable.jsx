import { useState, useEffect } from "react";

function EmployeeTable() {

  const [companies, setCompanies] =
    useState([]);

  useEffect(() => {

    fetch(
      "https://fake-json-api.mock.beeceptor.com/companies"
    )
      .then((response) =>
        response.json()
      )
      .then((data) => {
        setCompanies(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <div>
      <h2>Company Table</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Company Name</th>
            <th>Address</th>
          </tr>
        </thead>

        <tbody>

          {companies.map(
            (company) => (
              <tr
                key={company.id}
              >
                <td>
                  {company.id}
                </td>

                <td>
                  {company.name}
                </td>

                <td>
                  {company.address}
                </td>
              </tr>
            )
          )}

        </tbody>

      </table>
    </div>
  );
}

export default EmployeeTable;