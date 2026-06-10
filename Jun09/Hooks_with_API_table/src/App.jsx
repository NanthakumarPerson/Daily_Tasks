import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout
from "./Layout/Layout";

import Home
from "./Pages/Home";

import AddEmployee
from "./Pages/AddEmployee";

import About
from "./Pages/About";

import EmployeeTable
from "./Pages/EmployeeTable";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/" element={<MainLayout />}
        >

          <Route
            index
            element={<Home />}
          />

          <Route
            path="add-employee"
            element={
              <AddEmployee />
            }
          />

          <Route
            path="about"
            element={<About />}
          />

        <Route
          path="employee-table"
          element={
            <EmployeeTable />
          }
        />
        
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;