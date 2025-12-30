import React from "react";
import { Link } from "react-router-dom";
import WhyDonate from "./WhyDonate";
import Footer from "./Footer";

const Home = () => {
  return (
    <div>
      <div className="home">
        <h1>Donate Blood, Save Lives</h1>
        <p>
          Join our community of blood donors and make a difference today.
          Register as a donor or check the donor list to help those in need.
        </p>

        <div className="cta-buttons">
          <Link to="/register-donor" className="btn">
            Register as Donor
          </Link>

          <Link to="/donors" className="btn">
            View Donors
          </Link>

          <Link to="/contact" className="btn">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Why Donate Section */}
      <WhyDonate />
      <Footer />
    </div>
  );
};

export default Home;
