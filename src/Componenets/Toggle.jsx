// Importing React Hooks
import { useState } from "react";

// Functional Child Component
// Demonstrates Conditional Rendering using State
function Toggle() {

  // Creating state to control UI visibility
  // show → holds true/false
  // setShow → updates show value
  const [show, setShow] = useState(false);

  return (
    <div>

      {/* Button Click Event */}
      {/* Toggles show value between true and false */}
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {/* Conditional Rendering */}
      {/* If show = true → UI will display */}
      {/* If show = false → UI will hide */}
      {
        show && <h2>Now You Can See Me</h2>
      }

    </div>
  );
}

// Exporting component to use in Parent
export default Toggle;