import React from "react";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container mt-5 text-center">
      <h2>🏠 Welcome to the Home Page</h2>
      {user ? (
        <p>Hello, <strong>{user.email}</strong> 👋</p>
      ) : (
        <p>Please log in to access your account.</p>
      )}
    </div>
  );
}

export default Home;
