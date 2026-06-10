import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetch("https://fake-json-api.mock.beeceptor.com/companies")
      .then((response) => response.json())
      .then((data) => {
        setCompanies(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, [  ]);

  return (
    <div className="container">
      <h1>Company List</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Company Name</th>
            <th>Industry</th>
            <th>Count`ry</th>
          </tr>
        </thead>

        <tbody>
          {companies.map((company) => (
            <tr key={company.id}>
              <td>{company.id}</td>
              <td>{company.name}</td>
              <td>{company.industry}</td>
              <td>{company.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;