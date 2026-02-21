// Importing React library (needed for JSX in older setups)
import React, { Suspense } from "react";
// Importing React Hooks
// useState → to create and manage state (dynamic data)
// useEffect → to perform side effects after rendering
import { useEffect, useState } from "react";

// Importing Child Component
// Used for Parent → Child communication using Props
import Counter from "./Componenets/Counter";

import Toggle from "./Componenets/Toggle";

import UserList from "./Componenets/UserList";

import UsersAPI from "./Componenets/UserAPI";

import ProductsAPI from "./Componenets/ProductsAPI";

import ReRenderDemo from "./Componenets/ReRenderDemo";


import Reports from "./Componenets/Reports";

// Functional Component (UI is created using functions in React)
function App() {

  // This line runs every time the component re-renders
  // Helps to track how many times Parent component updates
  // React Re-render ≠ Full Page Reload
  // Re-render happens in Virtual DOM (memory), not in real browser DOM
  // React compares old vs new Virtual DOM (Diffing Algorithm)
  // Updates only the changed part in Real DOM
  // No full page refresh, no new network request
  console.log("Parent Component Re-rendered");

  // Creating State Variable
  // count → holds current value
  // setCount → function to update value
  // Initial value of count = 100
  const [count, setCount] = useState(100);




  // useEffect Hook (Side Effect Handler)
  // This runs AFTER rendering is completed
  // React uses Virtual DOM to avoid full DOM manipulation
  // Only required UI elements are updated for performance
  useEffect(() => {

    // Logs updated count value whenever count changes
    console.log("counter update:", count);

    // Dependency Array
    // useEffect will run ONLY when count value changes
  }, [count]);


  // JSX Return → UI to be displayed on screen
  return (
    <div>

      {/* Static Heading */}
      <h1>Parent Component</h1>

      {/* Passing data from Parent → Child using Props */}
      {/* value is the prop name, count is the state data */}
      {/* Props update causes Child component re-render */}
      <Counter value={count} />

      {/* // Conditional Rendering using state
          // UI is shown or hidden based on boolean condition
          // Implemented using Logical AND (&&) operator */}
      <Toggle />

      {/* 
          // map() is used to render list dynamically
          // key prop uniquely identifies each element
          // improves rendering performance */}
      <UserList />

      {/* // API call is a side effect
        // useEffect used to fetch data on component load
        // useState stores API response
        // UI updates after state change */}
      <UsersAPI />

      {/* // async → handles asynchronous API call
        // await → waits for response
        // useEffect → calls API after component load
/       // useState → stores API response
        // state update triggers re-render */}
      <ProductsAPI />


      <ReRenderDemo />


      {/* Button Click Event */}
      {/* onClick triggers when user clicks the button */}
      {/* setCount updates the state */}
      {/* count + 1 increases value */}
      {/* Updating state causes re-render */}
      {/* State Change → Re-render → Props Update → UI Update → useEffect Runs */}
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

    </div>
  );
}

// Exporting App Component to use in main.jsx
export default App;


// () → JSX return
// {} → JavaScript inside JSX
// [] → Array / useEffect dependency
// <> </> → Group multiple JSX elements


// ================== REACT PERFORMANCE OPTIMIZATION ==================

// In large React applications, unnecessary re-renders can impact performance.
// React provides multiple optimization techniques to prevent unwanted updates.

// 1️⃣ React.memo()
// React.memo is a Higher Order Component (HOC)
// Prevents child component from re-rendering if props have not changed
// Useful when parent re-renders but child data remains the same
// Optimizes UI by skipping unnecessary render cycles

// 2️⃣ useMemo()
// useMemo memoizes (stores) the result of expensive calculations
// Recomputes the value only when dependency changes
// Prevents heavy logic (sorting, filtering, large computations) from running on every render
// Improves performance in data-heavy applications

// 3️⃣ useCallback()
// useCallback memoizes functions
// Prevents function from being recreated on every render
// Returns the same function reference unless dependency changes
// Important when passing functions as props to avoid child re-renders

// 4️⃣ Component Splitting
// Breaking large components into smaller reusable components
// Ensures only affected part of UI re-renders
// Improves scalability, readability, and performance
// Common strategy in enterprise-level applications

// ================== EXECUTION FLOW ==================
// State Change → Re-render → Props Update → UI Update
// Optimization tools prevent unnecessary parts from re-rendering

// Interview One-Liner:
// "React performance in large applications is optimized using React.memo,
// useMemo, useCallback, and component splitting to prevent unnecessary re-renders."