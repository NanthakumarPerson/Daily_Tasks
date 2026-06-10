import { Outlet } from "react-router-dom";

import Header from "../Components/Header";

function Layout() {
  return (
    <>
      <Header />

      <div className="container">
        <Outlet />
      </div>
    </>
  );
}

export default Layout;