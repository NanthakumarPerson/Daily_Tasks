import {
  PROJECT_TITLE,
  HEADER_COLOR,
} from "../constants/constants";

function Header() {
  return (
    <div
      style={{
        backgroundColor: HEADER_COLOR,
        color: "white",
        padding: "15px",
        fontSize: "24px",
        fontWeight: "bold",
        textAlign: "left",
      }}
    >
      {PROJECT_TITLE}
    </div>
  );
}

export default Header;