import React, { useState } from "react";

function UserProfileCard() {
  const [player, setPlayer] = useState({
    name: "Virat Kohli",
    role: "Batsman",
    country: "India",
  });

  return (
    <div>
      <h2>User Profile Card</h2>

      <button
        onClick={() =>
          setPlayer({
            name: "Virat Kohli",
            role: "Batsman",
            country: "India",
          })
        }
      >
        Virat Kohli
      </button>

      <button
        onClick={() =>
          setPlayer({
            name: "Rohit Sharma",
            role: "Batsman",
            country: "India",
          })
        }
      >
        Rohit Sharma
      </button>

      <button
        onClick={() =>
          setPlayer({
            name: "MS Dhoni",
            role: "Wicket Keeper",
            country: "India",
          })
        }
      >
        MS Dhoni
      </button>

      <h3>Name: {player.name}</h3>
      <p>Role: {player.role}</p>
      <p>Country: {player.country}</p>
    </div>
  );
}

export default UserProfileCard;