// Importing React library for JSX support
import React from 'react'

// Functional Child Component
// Receives data from Parent Component using Props
function Counter(props) {

    // This line runs whenever Child component re-renders
    // Child re-render happens when:
    // 1. Parent re-renders AND
    // 2. Props value changes
    // Helps track unnecessary UI updates for performance optimization
    console.log("Child Component Re-rendered");

    return (
        <div>

            {/* Static Heading */}
            <h2>Child Component</h2>

            {/* Accessing data passed from Parent using Props */}
            {/* props.value contains updated count */}
            {/* When Parent updates state, new props are received */}
            {/* Receiving new props triggers Child re-render */}
            <p>Count Value from Parent: {props.value}</p>

        </div>
    );
}

// Exporting Child Component for use in Parent (App.jsx)
export default Counter;


// Parent State Update → Props Updated → Child Re-render
// Props are Read-Only (Immutable)
// Child cannot modify props directly
// Props enable Parent → Child communication