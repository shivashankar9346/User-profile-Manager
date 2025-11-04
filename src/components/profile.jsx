import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useUser from './useUser';
import 'remixicon/fonts/remixicon.css'

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = useUser();

  const user = users.find(u => u.id === Number(id));

  if (!user) return <p>User not found.</p>;

  const handleClick = () => {
    navigate('/')
  }

  return (
    <div className="profile-container">
      <button onClick={handleClick}>⬅️ Back to Home</button>
      <h2><i class="ri-admin-line"></i></h2>
      <h1>{user.name}</h1>
      <div className='details-card'>
        <h3 id='user-detail'> <span>Role :</span> <br /> {user.role}</h3>
        <h3 id='user-detail'><span> #User id :</span> <br /> {user.id}</h3>
        <h3 id='user-detail'> <span>Email</span> <br /> Not provided</h3>
        <h3 id='user-detail'><span>Phone</span> <br />Not provided</h3>
      </div>
    </div>
  );
};

export default Profile;
