import React from "react";
import donateImage from "../assets/blood.png"; // Add a relevant image in assets

const WhyDonate = () => {
  return (
    <section className="why-donate">
      <div className="why-donate-container">
        <div className="image-side">
          <img src={donateImage} alt="Donate Blood" />
        </div>
        <div className="content-side">
          <h2>Why Donate Blood?</h2>
          <p>
            Every donation can save up to 3 lives. Donating blood is a selfless act that
            not only helps patients in need but also inspires others to give back to the community.
            Join our network of donors and become a life-saver today.
          </p>
          <p>
            Inspire your friends and family by sharing your donation experience. 
            Together, we can build a stronger, healthier community.
          </p>
          <a href="/register-donor" className="btn">Become a Donor</a>
        </div>
      </div>
    </section>
  );
};

export default WhyDonate;
