import React, { useEffect, useState } from "react";

const NeedBlood = () => {
  const [bloodGroup, setBloodGroup] = useState("");
  const [allDonors, setAllDonors] = useState([]);
  const [matchedDonors, setMatchedDonors] = useState([]);
  const [searched, setSearched] = useState(false);

  // Fetch all donors with token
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
          alert("Failed to fetch donors. Please login again.");
          return;
        }

        const data = await res.json();
        setAllDonors(data);
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    };

    fetchDonors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const result = allDonors.filter(
      (donor) => donor.bloodGroup === bloodGroup
    );

    setMatchedDonors(result);
    setSearched(true);
  };

  return (
    <div className="auth-form">
      <h2>Need Blood</h2>

      <form onSubmit={handleSearch}>
        <input type="text" placeholder="Patient Name" required />

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          required
        >
          <option value="">Select Required Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <button type="submit">Find Donors</button>
      </form>

      {/* Results */}
      {matchedDonors.length > 0 && (
        <div className="donor-results">
          <h3>Matching Donors</h3>

          {matchedDonors.map((donor) => (
            <div key={donor.id} className="donor-card">
              <p><strong>Name:</strong> {donor.name}</p>
              <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
              <p><strong>City:</strong> {donor.city}</p>
              <p><strong>Phone:</strong> {donor.phone}</p>
              <p><strong>Email:</strong> {donor.email}</p>
              <p><strong>Gender:</strong> {donor.gender}</p>
              <p><strong>Age:</strong> {donor.age}</p>
            </div>
          ))}
        </div>
      )}

      {searched && matchedDonors.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "20px", color: "red" }}>
          No donors found for this blood group.
        </p>
      )}
    </div>
  );
};

export default NeedBlood;
