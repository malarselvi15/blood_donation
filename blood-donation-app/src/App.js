import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import DonorForm from "./components/DonorForm";
import DonorList from "./components/DonorList";
import NeedBlood from "./components/NeedBlood";
import Contact from "./components/Contact";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register-donor" element={<DonorForm />} />
        <Route path="/donors" element={<DonorList />} />
        <Route path="/need-blood" element={<NeedBlood />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
    </Router>
  );
}

export default App;
