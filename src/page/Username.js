
import React, { useState, useEffect } from 'react';

import '../home/css/style.css'

const Username = () => {
 

          const [clist, setCategoryList] = useState([]); // Category list state
         const getAllCategory = () => {
            fetch('http://localhost/sales/getcategory.php')
              .then((result) => result.json())
              .then((response) => {
                if (Array.isArray(response)) {
                  setCategoryList(response);
                } else {
                  console.error('API response is not an array:', response);
                  setCategoryList([]); // Set empty if invalid response
                }
              })
              .catch((error) => {
                console.error('Error fetching categories:', error);
                setCategoryList([]); // Set empty if fetch error
              });
          };
        
          useEffect(() => {
            getAllCategory(); // Fetch all items on component mount
          }, []);

          return (
            
<div className="container">
<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="/admin">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/login">Login</a>
        </li>


		<li class="nav-item">
          <a class="nav-link" href="/itemname">Item</a>
        </li>

		</ul>
    </div>
  </div>
</nav>
    <br></br><br></br>
<h1><b>Items Details</b></h1><br></br><br></br>
<table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>sl no</th>
                <th>User Name</th>

              </tr>
            </thead>
            <tbody>
              {clist.length > 0 ? (
                clist.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.full_name}</td>
                  
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No items available
                  </td>
                </tr>
              )}
            </tbody>
          </table>

    </div>
  )
}

export default Username