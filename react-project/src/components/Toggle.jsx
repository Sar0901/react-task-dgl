import React, { useState } from "react";
// import { useState } from "react";

const Toggle = () => {
  // let isDark = true;
  const [iscolor, setIsColor] = useState(false);
  function handleColorChange() {
    setIsColor(true);
  }

  return (
    <>
      {/* <div
      style={{
        backgroundColor: isDark ? "black" : "lightblue",
        color: isDark ? "white" : "black",
      }}
    >
      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>
    </div> */}
      <h1
        style={{
          color: iscolor ? "red" : "black",
        }}
      >
        red
      </h1>
      <button onClick={handleColorChange}>change mode</button>
    </>
  );
};

export default Toggle;
