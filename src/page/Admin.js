
import React, { useEffect, useState } from 'react'
import '../home/css/style.css'


import { useNavigate } from "react-router-dom";

const Admin = () => {

    const navigate = useNavigate(); // To redirect after successful update

    const handleLogout = () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if (confirmLogout) {
          // Clear authentication data from localStorage or sessionStorage
          localStorage.removeItem('authToken');
          sessionStorage.clear();
      
          // Replace the current history stack
          navigate('/', { replace: true });
      
          // Prevent going back using browser navigation
          window.history.pushState(null, document.title, window.location.href);
    window.addEventListener('popstate', function () {
      window.history.pushState(null, document.title, window.location.href);
    });
        }
      };
      
    
      


  return (
    
<div>
        <link rel="stylesheet" href="..//page/css/main.css"/>
    

        <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="/">Home</a>
        </li>
       </ul>
    </div>
  </div>
</nav>


    <title>Admin</title>



    <div class="admin">
       
        <div class="card">
            <h3>users</h3>
            <p></p>
            <a href="/username" class="button">users</a>
        </div>

       
        <div class="card">
            <h3>item</h3>
            <p></p>
            <a href="/itemname" class="button">items</a>
        </div>

        <div class="card">
            <h3>layout</h3>
            <p></p>
            <button onClick={handleLogout} className="btn btn-danger">LOGOUT</button>
        </div>

    </div>



    </div>
  )
}

export default Admin