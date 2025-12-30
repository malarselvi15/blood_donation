import React, { useEffect, useState } from "react";

const DonorList = () => {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    const fetchDonors = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        return;
      }

      try {
        const res = await fetch("http://localhost:8080/api/donors", {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` // Send token
          }
        });

        if (!res.ok) {
          alert("Failed to fetch donors. Login first.");
          return;
        }

        const data = await res.json();
        setDonors(data);
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    };

    fetchDonors();
  }, []);

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      return;
    }

    if (window.confirm("Are you sure you want to delete this donor?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/donors/${id}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (response.ok) {
          setDonors(donors.filter(d => d.id !== id));
        } else {
          alert("Failed to delete donor");
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    }
  };

  const handleEdit = (donor) => {
    localStorage.setItem("editDonor", JSON.stringify(donor));
    window.location.href = "/register-donor"; // Redirect to form
  };

  return (
    <div className="donor-list">
      <h2>Registered Donors</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Age</th>
            <th>Gender</th>
            <th>City</th>
            <th>Availability</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donors.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>No donors registered</td>
            </tr>
          ) : (
            donors.map((donor) => (
              <tr key={donor.id}>
                <td>{donor.name}</td>
                <td>{donor.bloodGroup}</td>
                <td>{donor.phone}</td>
                <td>{donor.email}</td>
                <td>{donor.age}</td>
                <td>{donor.gender}</td>
                <td>{donor.city}</td>
                <td style={{
                  color:
                    donor.availability === "Available" ? "green" :
                    donor.availability === "Not Available" ? "red" : "orange"
                }}>
                  {donor.availability}
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="edit" onClick={() => handleEdit(donor)}>Edit</button>
                    <button className="delete" onClick={() => handleDelete(donor.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DonorList;
