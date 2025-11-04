// src/App.jsx
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from  './components/home';
import Profile from './components/profile';
import { UserProvider } from './components/userContext';

const App = () => {

  const Router=createBrowserRouter([
    {
      path:'/',
      element:
      <div>
        <Home/>
      </div>
    },
    {
       path:'/profile/:id',
      element:
      <div>
        <Profile />
      </div>
    }
  ])
  return (
    <UserProvider>

      <RouterProvider router={Router}/>
    </UserProvider>
  );
};

export default App;
