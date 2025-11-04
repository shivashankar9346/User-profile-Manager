import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate API call
  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { id: 1, name: 'Shiva Shankar', role: 'Developer' },
        { id: 2, name: 'Pardhu', role: 'Manager' },
        { id: 3, name: 'Purushotham', role: 'Designer' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <UserContext.Provider value={{ users, setUsers, loading }}>
      {children}
    </UserContext.Provider>
  );
};
