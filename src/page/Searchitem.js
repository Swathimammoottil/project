import { useState } from "react";
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Searchitem = ({ item_id }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemDetails, setItemDetails] = useState(null);
  const navigate = useNavigate(); // Use the useNavigate hook for navigation

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!searchTerm.trim()) {
      return;
    }

    try {
      const response = await fetch(`http://localhost/sales/searchitem.php?id=${item_id}`);
      const data = await response.json();

      if (data.length > 0) {
        setItemDetails(data[0]); // Assuming only one item will be returned
      } else {
        setItemDetails(null);
      }
    } catch (error) {
      console.error("Error fetching search results:", error);
      setItemDetails(null);
    }
  };

  const handleDiscoverMoreClick = () => {
    // Redirect to item details page
    navigate(`/search/${item_id}`);
  };

  return (
    <div>
      <section id="populer-products" className="populer-products">
        <div className="container">
          <div className="populer-products-content">
            <form onSubmit={handleSearch}>
              <div className="col-md-4">
                <label htmlFor="amountInput" className="white-text">Enter Amount</label>
                <input
                  type="text"
                  name="item_name"
                  className="form-control"
                  placeholder="Enter item"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <button type="submit" className="btn btn-success mt-4">Submit</button>
              </div>
            </form>

            {itemDetails ? (
              <div className="col-md-12">
                <h2>{itemDetails.name}</h2>
                <img src={`./home/images/populer-products/${itemDetails.image}`} alt="Item image" />
                <p>{itemDetails.description}</p>
                <div className="populer-products-price">
                  <h4>Price: <span>${itemDetails.price}</span></h4>
                </div>
                <button className="btn-cart welcome-add-cart populer-products-btn" onClick={handleDiscoverMoreClick}>
                  Discover More
                </button>
              </div>
            ) : (
              <div className="col-md-12 text-center">
                <p>No item found</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Searchitem;
