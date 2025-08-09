import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Index";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";
import SuperAdminDashboard from "./pages/superadmindashboard/Index";
import Register from "./pages/register/Index";


function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/superadmin" element={<SuperAdminDashboard/>}/>
        <Route path="/register" element={<Register />} />

        <Route path="*" element={<div>404 Not Found</div>} />
       
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
