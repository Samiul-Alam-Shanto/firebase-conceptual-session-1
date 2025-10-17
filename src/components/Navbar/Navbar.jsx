import React, { use } from "react";
import logo from "../../assets/react.svg";
import MyContainer from "../MyContainer/MyContainer";
import MyLinks from "../MyLinks/MyLinks";
import { Link, Navigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import { toast } from "react-toastify";
const Navbar = () => {
  const { user, signoutUser } = use(AuthContext);

  const handleNavBtn = () => {
    signoutUser()
      .then(() => {
        toast.success("Signout Successful");
      })
      .catch((error) => toast.error(error.message));
  };
  return (
    <div className="bg-slate-100f py-2 border-b border-b-slate-300 ">
      <MyContainer className="flex items-center justify-between">
        <figure>
          <img src={logo} className="w-[55px]" />
        </figure>
        <ul className="flex items-center gap-2">
          <li>
            <MyLinks to={"/"}>Home</MyLinks>
          </li>
          <li>
            <MyLinks to={"/about-us"}>About US</MyLinks>
          </li>
          <li>
            <MyLinks to={"/profile"}>Profile</MyLinks>
          </li>
        </ul>

        <button className="bg-purple-500 text-white px-4 py-2 rounded-md font-semibold cursor-pointer">
          {user ? (
            <a onClick={handleNavBtn}>Sign Out</a>
          ) : (
            <Link to={"/login"}>Login</Link>
          )}
        </button>
      </MyContainer>
    </div>
  );
};

export default Navbar;
