// Importing React Hooks
// useState → used to store dynamic data (API response)
// useEffect → used to perform side effects like API call after rendering
import { useEffect, useState } from "react";


// Functional Component
// This component is responsible for calling API and displaying products
function ProductsAPI() {

  // Creating State Variable
  // products → stores API response data
  // setProducts → updates the products state
  // Initial value is empty array because API data will come later
  const [products, setProducts] = useState([]);


  // Async Function to Call API
  // async keyword allows usage of await inside function
  // API call is asynchronous (takes time to respond)
  const fetchProducts = async () => {

    // fetch() sends request to server to get product data
    // await waits until server responds
    // Without await → next line runs before response is received
    const res = await fetch("https://fakestoreapi.com/products");

    // Server responds in JSON format (string)
    // res.json() converts JSON into JavaScript Object
    // await waits until conversion is completed
    const data = await res.json();

    // Storing API data inside React state
    // setProducts updates products value
    // Updating state automatically triggers re-render
    setProducts(data);
  };


  // useEffect Hook
  // Runs AFTER component is rendered on screen
  // API Call is a side effect so it should run after rendering

  // Dependency Array []
  // Empty dependency means:
  // Run this effect ONLY ONCE when component loads
  // Prevents API from calling again and again on every re-render
  useEffect(() => {
    fetchProducts();
  }, []);


  // JSX Return → UI to display on screen
  return (
    <div>

      {/* Static Heading */}
      <h2>Products List</h2>

      {/* Rendering API data dynamically using map() */}
      {/* products contains array of objects from API */}
      {/* key prop uniquely identifies each element for React diffing */}
      {
        products.map((product) => (
          <p key={product.id}>{product.title}</p>
        ))
      }

    </div>
  );
}


// Exporting component so it can be used inside App.jsx
export default ProductsAPI;