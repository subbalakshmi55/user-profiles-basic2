import React from "react";

const UserCard = ({ user }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <div className="card h-100 shadow">
      <img src={avatarUrl} className="card-img-top" alt={user.name} />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text"><strong>Email:</strong> {user.email}</p>
        <p className="card-text"><strong>Phone:</strong> {user.phone}</p>
        <p className="card-text"><strong>Website:</strong> {user.website}</p>
        <p className="card-text"><strong>Company:</strong> {user.company.name}</p>
        <p className="card-text"><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
      </div>
    </div>
  );
};

export default UserCard;
