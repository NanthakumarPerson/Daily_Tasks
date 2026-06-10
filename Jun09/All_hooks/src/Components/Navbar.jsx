import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">

      <Link
        className="nav-btn"
        to="/"
      >
        Home
      </Link>

      <Link
        className="nav-btn"
        to="/add-employee"
      >
        Add Employee
      </Link>

      <Link
        className="nav-btn"
        to="/about"
      >
        About Us
      </Link>

    </div>
  );
}

export default Navbar;