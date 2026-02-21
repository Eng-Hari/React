// Importing React for JSX support
import React from "react";

// Functional Child Component
// Demonstrates rendering list using map()
function UserList() {

  // Array of objects (dynamic data)
  const users = [
    { id: 1, name: "Hari" },
    { id: 2, name: "John" }
  ];

  return (
    <div>

      <h2>User List</h2>

      {/* Rendering list dynamically using map() */}
      {/* key prop helps React identify each element */}
      {
        users.map((user) => (
          <p key={user.id}>{user.name}</p>
        ))
      }

    </div>
  );
}

// Exporting component to use in Parent
export default UserList;