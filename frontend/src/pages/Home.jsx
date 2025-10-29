import React from "react";

const Home = ({ user, error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col bg-gray-100 text-gray-800 text-2xl">
      {error && <p className="text-red-500 block">{error}</p>}
      {user ? (
        <p>
          Hello {user.username} with email: {user.email}
        </p>
      ) : (
        <p>Please log in to access your account.</p>
      )}
    </div>
  );
};

export default Home;
