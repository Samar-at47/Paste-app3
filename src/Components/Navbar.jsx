import React from "react";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="flex  gap-14 ">
      <NavLink>Home</NavLink>
      <NavLink>Pastes</NavLink>
    </div>
  );
};

export default Navbar;
