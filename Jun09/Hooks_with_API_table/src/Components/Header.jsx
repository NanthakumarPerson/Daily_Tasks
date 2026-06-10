import {
  PROJECT_TITLE,
  HEADER_COLOR,
} from "../Constants/Constants";

import Navbar from "./Navbar";

function Header() {
  return (
  <div
    className="header"
    style={{
      backgroundColor: HEADER_COLOR,
      color: "white",
      padding: "15px 25px",

      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <div
      style={{
        fontSize: "24px",
        fontWeight: "bold",
      }}
    >
      {PROJECT_TITLE}
    </div>

    <Navbar />
  </div>
);
}

export default Header;