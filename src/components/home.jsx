import React from 'react';
import useUser from './useUser';
import UserCard from './userCard';
import '../App.css' 

const Home = () => {
  const { users, loading } = useUser();

  if (loading) return <h2>Loading user profiles...</h2>;

  return (
    <div className="home-container">
      <h1>User Profile Manager</h1>
      <div className="card-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Home;
