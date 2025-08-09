import React, { useState } from "react";
import AuthForm from "@/features/auth/components/AuthForm";
import { useNavigate } from "react-router-dom";
import bugImage from "@/assets/bugImage.jpg";
import {toast} from "react-toastify";
import { loginUser } from "@/features/auth/service/Index";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(formData);
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("userType", res.data.userType);
      localStorage.setItem("userId", res.data.user._id);

      toast.success("Login successful!",{
        autoClose:2000,
      })
      navigate("/superadmin");
    } catch (err) {
      toast.error("Login failed. Please check your credentials.");
      console.error(err.response?.data || "Login error");
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{
        backgroundImage: `url(${bugImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
  
      <div className="relative z-10">
        <AuthForm
          formType="login"
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
        />
      </div>
    </div>
  );
  
  
    
};

export default Login;
