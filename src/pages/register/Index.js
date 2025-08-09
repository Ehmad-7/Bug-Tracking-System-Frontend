import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "@/features/auth/components/AuthForm";
import { toast } from "react-toastify";
import bugImage from "@/assets/bugImage.jpg";
import { newUser } from "@/features/auth/service/Index";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    userType: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await newUser(formData);
      toast.success("User created successfully!",{
        autoClose:2000
      });
      navigate("/superadmin"); 
    } catch (err) {
      console.error(err.response?.data || err);
      toast.error("Registration failed.");
    }
  };
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bugImage})` }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
      <div className="relative z-10">
        <AuthForm
          formType="signup"
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}

export default Index
