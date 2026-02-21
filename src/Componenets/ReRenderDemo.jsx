
/*
====================================================================================
REACT PERFORMANCE OPTIMIZATION – RE-RENDER CONTROL
====================================================================================

In large applications like:

- Inventory Dashboard
- Billing Software
- Admin Panel
- E-Commerce Apps

Unnecessary re-rendering can cause:

🚨 Slow typing
🚨 Button delay
🚨 Table lag
🚨 UI freeze

By default in React:

Parent Re-render
↓
All Child Components Re-render ❌

Even if their props didn’t change.

React provides optimization techniques to avoid this.

------------------------------------------------------------------------------------
1️⃣ React.memo()
------------------------------------------------------------------------------------
Prevents child component from re-rendering
if props have not changed.

Internally:
Performs shallow comparison of old props vs new props.

If:
Old Props === New Props
→ Skip Re-render

------------------------------------------------------------------------------------
2️⃣ useCallback()
------------------------------------------------------------------------------------
Every re-render creates a new function in memory.

Example:
const deleteProduct = () => {}

OLD FUNCTION !== NEW FUNCTION

If passed to child:
React thinks prop changed → Child re-renders ❌

useCallback memoizes function reference
and returns same function instance
until dependency changes.

------------------------------------------------------------------------------------
3️⃣ useMemo()
------------------------------------------------------------------------------------
Heavy operations like:

- Filtering
- Sorting
- Calculations

run again on every re-render.

Example:
products.filter()

With large data (500+ rows)
this causes UI lag.

useMemo caches the calculated value
and re-runs only when dependency changes.

------------------------------------------------------------------------------------
4️⃣ Component Splitting
------------------------------------------------------------------------------------
Splitting large UI into smaller components
ensures only affected part re-renders.

------------------------------------------------------------------------------------
5️⃣ Proper List Key
------------------------------------------------------------------------------------
key={index} ❌

React cannot track changes
→ Full list re-render

key={item.id} ✅

React updates only changed item.

------------------------------------------------------------------------------------
6️⃣ Lazy Loading
------------------------------------------------------------------------------------
Normal Import:
Loads component during initial page load ❌

Lazy Load:
Loads component only when required ✅

const Reports = React.lazy(() => import("./Reports"))

Must be wrapped inside Suspense.

====================================================================================
*/

// Importing required React hooks and Suspense
// useState → to manage dynamic data (state)
// useMemo → to cache expensive calculations
// useCallback → to cache function reference
// Suspense → to handle lazy loaded components loading state
import React, { useState, useMemo, useCallback, Suspense } from "react";

// Lazy load Reports component using dynamic import
// This will NOT load Reports during initial page load
// It will load ONLY when this component is rendered
// Helps reduce initial bundle size
const Reports = React.lazy(() => import("./Reports"));

// React.memo prevents unnecessary re-render of Row component
// Row will re-render ONLY if its props (item, onDelete) change
const Row = React.memo(({ item, onDelete }) => {

  // This helps us track re-render of each row in console
  console.log("Row Re-rendered :", item.name);

  return (
    <div>

      {/* Display product name */}
      {item.name}

      {/* Button click calls delete function passed from parent */}
      {/* Passing function as prop */}
      <button onClick={() => onDelete(item.id)}>
        Delete
      </button>

    </div>
  );
});

// React.memo prevents unnecessary re-render of Table component
// Table will re-render ONLY when data or onDelete changes
const Table = React.memo(({ data, onDelete }) => {

  // Track table re-render in console
  console.log("Table Re-rendered");

  return (
    <div>

      {/* map() loops through filtered product list */}
      {/* key={item.id} helps React track changes efficiently */}
      {/* Prevents full list re-render */}
      {data.map(item => (
        <Row
          key={item.id}
          item={item}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
});

// Navbar Component
// This will re-render when parent component re-renders
function Navbar() {

  console.log("Navbar Re-rendered");

  return <h4>Navbar</h4>
}

// Sidebar Component
// This will re-render when parent component re-renders
function Sidebar() {

  console.log("Sidebar Re-rendered");

  return <h4>Sidebar</h4>
}

// Form Component
// This will re-render when parent component re-renders
function Form() {

  console.log("Form Re-rendered");

  return <h4>Form</h4>
}

// Main Dashboard Component
export default function ReRenderDemo() {

  // search state holds the search input value
  // Updating this will cause component re-render
  const [search, setSearch] = useState("");

  // products state holds product list
  // Updating this will cause component re-render
  const [products, setProducts] = useState([
    { id: 1, name: "Pen" },
    { id: 2, name: "Book" },
    { id: 3, name: "Scale" }
  ]);

  // useCallback prevents deleteProduct function
  // from being recreated on every re-render
  // Same function reference is reused
  const deleteProduct = useCallback((id) => {

    // Remove selected product from list
    // filter() returns new array without selected product
    setProducts(prev => prev.filter(p => p.id !== id));

  }, []);

  // useMemo caches filtered result
  // Prevents filter from running again
  // unless products or search changes
  const filteredData = useMemo(() => {

    // Helps track filter execution in console
    console.log("Filtering Happened");

    return products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

  }, [products, search]);

  // Track parent component re-render
  console.log("Dashboard Re-rendered");

  return (
    <div>

      {/* Navbar Component */}
      <Navbar />

      {/* Sidebar Component */}
      <Sidebar />

      {/* Search Input Field */}
      {/* Typing updates search state */}
      {/* Causes parent re-render */}
      <input
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table receives filtered data */}
      {/* React.memo skips render if props unchanged */}
      <Table
        data={filteredData}
        onDelete={deleteProduct}
      />

      {/* Form Component */}
      <Form />

      {/* Suspense shows fallback until Reports loads */}
      {/* Lazy loaded component */}
      <Suspense fallback={<h3>Loading Reports...</h3>}>
        <Reports />
      </Suspense>

    </div>
  );
}
