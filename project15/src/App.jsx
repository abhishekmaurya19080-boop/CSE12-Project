import React, { useState } from "react";

function CheckboxExample() {
  const [skills, setSkills] = useState([]);

  // Handle checkbox change
  const handleCheckbox = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;

    setSkills((prevSkills) => {
      if (checked) {
        // Add value
        return [...prevSkills, value];
      } else {
        // Remove value
        return prevSkills.filter((item) => item !== value);
      }
    });
  };

  return (
    <div>
      <h2>Select Skills</h2>

      {/* Checkbox list */}
      <input type="checkbox" value="Java" onChange={handleCheckbox} /> Java
      <br />
      <input type="checkbox" value="React" onChange={handleCheckbox} /> React
      <br />
      <input type="checkbox" value="Python" onChange={handleCheckbox} /> Python
      <br />

      {/* Display selected values */}
      <h3>Selected Skills:</h3>
      <p>{skills.join(", ")}</p>
    </div>
  );
}

export default CheckboxExample;