import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css'

const UserCard = ({ user }) => {
  const navigate = useNavigate();

  const handleClick=()=>{
    navigate(`/profile/${user.id}`)
  }

  return (
    <div className="user-card">
      <h2><i class="ri-admin-line"></i></h2>
      <h3>{user.name}</h3>
      <p>{user.role}</p>
      <button onClick={handleClick}>View Profile</button>
    </div>
  );
};

export default UserCard;
