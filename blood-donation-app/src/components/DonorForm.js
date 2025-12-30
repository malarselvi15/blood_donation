import React, { useState, useEffect } from "react";

const DonorForm = () => {
  const [formData, setFormData] = useState({
    id: null, // For edit
    name: "",
    phone: "",
    email: "",
    age: "",
    gender: "",
    bloodGroup: "",
    city: "",
    availability: "Available"
  });

  // Check if editing a donor
  useEffect(() => {
    const donor = JSON.parse(localStorage.getItem("editDonor"));
    if (donor) {
      setFormData(donor);
      localStorage.removeItem("editDonor"); // Clear after loading
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // Get JWT token
      if (!token) {
        alert("Please login first!");
        return;
      }

      const url = formData.id
        ? `http://localhost:8080/api/donors/${formData.id}`
        : "http://localhost:8080/api/donors";

      const method = formData.id ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` // Send token
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age)
        })
      });

      if (response.ok) {
        alert(`Donor ${formData.id ? "Updated" : "Registered"} Successfully!`);
        setFormData({
          id: null,
          name: "",
          phone: "",
          email: "",
          age: "",
          gender: "",
          bloodGroup: "",
          city: "",
          availability: "Available"
        });
        window.location.href = "/donors"; // Redirect to donor list
      } else {
        alert("Failed to save donor");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="auth-form">
      <h2>{formData.id ? "Edit Donor" : "Register as Donor"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
        <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
        <select name="availability" value={formData.availability} onChange={handleChange} required>
          <option value="Available">Available</option>
          <option value="Not Available">Not Available</option>
          <option value="Recently Donated">Recently Donated</option>
        </select>
        <button type="submit">{formData.id ? "Update" : "Register"}</button>
      </form>
    </div>
  );
};

export default DonorForm;
