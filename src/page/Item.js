import React, { useState, useEffect } from 'react';
import '../home/css/style.css'

function Item() {
  const [formData, setFormData] = useState({
    item_id: '',
    item_name: '',
    description: '',
    image: '',
    amount: ''  });

  const [clist, setCategoryList] = useState([]); // Category list state

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value, // Handle file input for "image"
    });
  };

  // Save item to the server
  const saveItem = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('item_id', formData.item_id);
    data.append('item_name', formData.item_name);
    data.append('description', formData.description);
    data.append('image', formData.image); // File input
    data.append('amount', formData.amount);

    fetch('http://localhost/sales/saveitem.php', {
      method: 'POST',
      body: data,
    })
      .then((result) => result.json())
      .then((data) => {
        if (data.Status === 'true') {
          alert('Saved successfully');
          setFormData({
            item_id: '',
            item_name: '',
            description: '',
            image: '',
            amount: ''
          });
          getAllCategory(); // Refresh the list after saving
        } else {
          alert(data.Message);
        }
      })
      .catch((error) => {
        console.error('Error saving data:', error);
      });
  };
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
  

  // Fetch all items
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

  useEffect(() => {
    getAllCategory(); // Fetch all items on component mount
  }, []);

  // Handle item deletion
  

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
          <a class="nav-link active" aria-current="page" href="/">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/login">Login</a>
        </li>


		<li class="nav-item">
          <a class="nav-link" href="/visitor">Item</a>
        </li>

		<li class="nav-item">
          <a class="nav-link" href="/registration">Registration</a>
        </li>

      
      </ul>
      
    </div>
  </div>
</nav>
<br></br>
      <h2>Items Details</h2>
      <div className="row">
        {/* Form for adding/updating an item */}
        <div className="col-md-6">
          <form className="row g-3" onSubmit={saveItem}>


            <div className="form-group">
              <label>Item Name</label>
              <input
                type="text"
                className="form-control"
                name="item_name"
                value={formData.item_name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                className="form-control"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                className="form-control"
                name="image"
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Amount</label>
              <input
                type="text"
                className="form-control"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

           

            <div className="form-group pt-2">
              <button type="submit" className="btn btn-primary mb-3">
                Save
              </button>
            </div>
          </form>
        </div>

        {/* Table to display items */}
        <div className="col-md-6">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Item ID</th>
                <th>Item Name</th>
                <th>Description</th>
                <th>Image</th>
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
                    <td>
                    <img
                        src={item.image}
                        alt="Ad"
                        style={{ width: '100px', height: 'auto' }}
                      />
                    </td>
                    <td>{item.amount}</td>
                    <td>
                    <button onClick={() =>{ deleteitem(item.item_id) }}
                        className="btn btn-danger"
                        
                      >
                        Delete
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
      </div>
    </div>
  );
}

export default Item;
