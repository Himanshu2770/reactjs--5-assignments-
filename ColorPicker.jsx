import React, { useState } from 'react';

const ColorPicker = () => {
  const [color, setColor] = useState("Red");

  return (
    <>
      <h1>Color Picker</h1>

      <div
        style={{
          width: "200px",
          height: "100px",
          border: "1px solid black",
          backgroundColor: color,
        }}
      >
        {color}
      </div>

      <br />

      <button onClick={() => setColor("Red")}>Red</button>
      <button onClick={() => setColor("Green")}>Green</button>
      <button onClick={() => setColor("Blue")}>Blue</button>
      <button onClick={() => setColor("Yellow")}>Yellow</button>
    </>
  );
};

export default ColorPicker;