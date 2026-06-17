import React from "react";
import profilepic from "./assets/profile.jpg";
import Card from "./components/Card";

const App = () => {
  return (
    <div className="parent">
      <div className="card">
        <img src={profilepic} alt="Profile" />
        <h1>Aman Mishra</h1>
        <p>Lorem ipsum dolor sit amet.</p>
        <button>View Photo</button>
      </div>
      <div className="card">
        <img src={profilepic} alt="Profile" />
        <h1>Aman Mishra</h1>
        <p>Lorem ipsum dolor sit amet.</p>
        <button>View Photo</button>
      </div>
      <div className="card">
        <img src={profilepic} alt="Profile" />
        <h1>Aman Mishra</h1>
        <p>Lorem ipsum dolor sit amet.</p>
        <button>View Photo</button>
      </div>
      <div className="card">
        <img src={profilepic} alt="Profile" />
        <h1>Aman Mishra</h1>
        <p>Lorem ipsum dolor sit amet.</p>
        <button>View Photo</button>
      </div>

      <Card />
      <Card />
    </div>
  );
};

export default App;
