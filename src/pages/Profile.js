// // src/pages/Profile.js
// import React, { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import "./Profile.css";

// const Profile = () => {
//   const { user } = useContext(AuthContext);

//   if (!user) return <p>You must be logged in to view your profile.</p>;

//   return (
//     <div className="profile-page">
//       <h1>My Profile</h1>
//       <div className="profile-card">
//         <p><strong>Name:</strong> {user.name}</p>
//         <p><strong>Username:</strong> {user.username}</p>
//         <p><strong>Email:</strong> {user.email}</p>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import React from "react";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return <p>Please login to view your profile.</p>;

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      <div className="profile-card">
        <img
          src={`https://ui-avatars.com/api/?name=${user.name}&background=beige&color=444`}
          alt="Avatar"
          className="avatar"
        />
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  );
};

export default Profile;
