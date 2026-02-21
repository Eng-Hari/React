// Importing Hooks
import { useEffect, useState } from "react";

// Functional Component to fetch API data
function UserAPI() {

  // State to store API response
  const [users, setUsers] = useState([]);

  // API Call using useEffect
  // Runs only once when component loads
  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {

        // Storing API data in state
        setUsers(data);

      });

  }, []); // Empty dependency → run only once

  return (
    <div>

      <h2>Users from API</h2>

      {/* Rendering API data dynamically */}
      {
        users.map((user) => (
          <p key={user.id}>{user.name}</p>
        ))
      }

    </div>
  );
}

export default UserAPI;