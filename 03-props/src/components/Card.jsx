import React from "react";
import profilepic from "../assets/profile.jpg";

const Card = () => {
  return (
    <div className="card">
      <img src={profilepic} alt="Profile" />
      <h1>Aman Mishra</h1>
      <p>Lorem ipsum dolor sit amet.</p>
      <button>View Photo</button>
    </div>
  );
};

export default Card;
