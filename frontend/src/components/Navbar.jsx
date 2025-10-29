import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };
  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center">
      <div>
        <Link to="/" className="text-white text-lg font-bold">
          Mern Authenticated
        </Link>
      </div>

      {user ? (
        <button
          onClick={handleLogout}
          className="text-white outline-none shadow border-red-600 border-2 cursor-pointer rounded px-4 py-1 bg-red-500 hover:bg-red-600 transition ease-in-out"
        >
          Logout
        </button>
      ) : (
        <div className="space-x-4">
          <Link
            to="/login"
            className="text-white outline-none shadow border-blue-600 border-2 cursor-pointer rounded px-4 py-1 bg-blue-500 hover:bg-blue-600 transition ease-in-out"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="text-white outline-none shadow border-blue-600 border-2 cursor-pointer rounded px-4 py-1 bg-blue-500 hover:bg-blue-600 transition ease-in-out"
          >
            Register
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
