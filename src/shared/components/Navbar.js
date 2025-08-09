import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ mainHeading, handleLogout, userType, setShowUsers, setShowProjects, setShowBugs }) => {
  const navigate = useNavigate();

  const showManagementButtons = userType === "superadmin" || userType === "manager";

  return (
    <nav className="bg-[#1E1E2F] px-6 py-4 shadow-md border-b border-[#2D2D3A]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <h1 className="text-2xl font-bold bg-gradient-to-r from-red-500 to-indigo-500 text-transparent bg-clip-text ml-4">
          {mainHeading}
        </h1>

        <div className="flex-1 flex justify-center space-x-6">
          {showManagementButtons && (
            <>
              <button
                onClick={() => navigate("/register")}
                className="text-base text-yellow-400 font-semibold hover:text-white transition duration-200"
              >
                Create User
              </button>

              <button
                onClick={() => {
                  setShowUsers(true);
                  setShowProjects(false);
                  setShowBugs(false);
                }}
                className="text-base text-yellow-400 font-semibold hover:text-white transition duration-200"
              >
                Manage Users
              </button>

              <button
                onClick={() => {
                  setShowUsers(false);
                  setShowProjects(true);
                  setShowBugs(false);
                }}
                className="text-base text-yellow-400 font-semibold hover:text-white transition duration-200"
              >
                Manage Projects
              </button>
            </>
          )}

          {userType === "superadmin" && (
            <button
              onClick={() => {
                setShowUsers(false);
                setShowProjects(false);
                setShowBugs(true);
              }}
              className="text-base text-yellow-400 font-semibold hover:text-white transition duration-200"
            >
              Manage Bugs
            </button>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="text-base text-white bg-red-600 px-4 py-1.5 rounded-md hover:bg-red-700 transition duration-200 mr-2"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
