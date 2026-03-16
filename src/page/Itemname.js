
import React, { useState, useEffect } from 'react';
import '../home/css/style.css'
import { useNavigate } from "react-router-dom";


const Itemname = () => {
        const navigate = useNavigate(); // To redirect after successful update
    
 

          const [clist, setCategoryList] = useState([]); // Category list state
         const getAllCategory = () => {
            fetch('http://localhost/sales/getitem.php')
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

          const handleaUpdate=()=>{
alert("Item Accepted");
navigate('/admin')
          };

          const deleteitem = (item_id) => {
            const data = new FormData();
            data.append("item_id", item_id);
            
                fetch('http://localhost/sales/deleteitem.php', {
                  method: 'POST',
                  body:data
              
                })
                  .then((result) => result.json())
                  .then((data) => {
                    if(data.Status){
                    getAllCategory();
                    }
                    else{
                      alert(data.message)
            
                    }
                  })
                 
              }
        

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
          <a class="nav-link" href="/username">User</a>
        </li>

		</ul>
    </div>
  </div>
</nav>
    <br></br><br></br>
<center><h1><b>Items Details</b></h1></center>
<br></br><br></br>

<table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Item ID</th>
                <th>Item Name</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Action</th>

              </tr>
            </thead>
            <tbody>
              {clist.length > 0 ? (
                clist.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.item_name}</td>
                    <td>{item.description}</td>
                    
                    <td>{item.amount}</td>
                    <td>
                      <button onClick={handleaUpdate}
                        className="btn btn-success"
                        
                      >
                        Approve
                      </button>
                      <button onClick={() =>{ deleteitem(item.item_id) }}
                        className="btn btn-danger"
                        
                      >
                        Reject
                      </button>
                    </td>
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

export default Itemname