import React, { useState } from 'react';
import './home/css/style.css';
import Searchitem from './page/Searchitem';

function Layout({ item_id }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemDetails, setItemDetails] = useState(null);

	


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

  return (
    <>
      <link href="https://fonts.googleapis.com/css?family=Roboto:100,100i,300,300i,400,400i,500,500i,700,700i,900,900i" rel="stylesheet" />
      <title>Furniture</title>
      <link rel="shortcut icon" type="image/icon" href="assets/logo/favicon.png" />
      <link rel="stylesheet" href="assets/css/font-awesome.min.css" />
      <link rel="stylesheet" href="assets/css/linearicons.css" />
      <link rel="stylesheet" href="assets/css/animate.css" />
      <link rel="stylesheet" href="assets/css/owl.carousel.min.css" />
      <link rel="stylesheet" href="assets/css/owl.theme.default.min.css" />
      <link rel="stylesheet" href="assets/css/bootstrap.min.css" />
      <link rel="stylesheet" href="assets/css/bootsnav.css" />
      <link rel="stylesheet" href="assets/css/style.css" />
      <link rel="stylesheet" href="assets/css/responsive.css" />
      <script src="https://oss.maxcdn.com/html5shiv/3.7.3/html5shiv.min.js"></script>
      <script src="https://oss.maxcdn.com/respond/1.4.2/respond.min.js"></script>

      <body>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">Navbar</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active" href="/">Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/login">Login</a>
                </li>
               
                <li className="nav-item">
                  <a className="nav-link" href="/registration">Registration</a>
                </li>
              </ul>
             
            </div>
          </div>
        </nav>

        <br></br>
       
  <div class="row">    
  
    
<div class="col-md-12">
  <img src='./home/images/new.jpeg'></img>
</div>
</div>

		


        <footer id="footer" className="footer">
          <div className="container">
            <div className="hm-footer-copyright text-center">
              <div className="footer-social">
                <a href="#"><i className="fa fa-facebook"></i></a>
                <a href="#"><i className="fa fa-instagram"></i></a>
                <a href="#"><i className="fa fa-linkedin"></i></a>
                <a href="#"><i className="fa fa-pinterest"></i></a>
                <a href="#"><i className="fa fa-behance"></i></a>
              </div>
              <p>
                &copy;copyright. designed and developed by <a href="https://www.themesine.com/">themesine</a>
              </p>
            </div>
          </div>

          <div id="scroll-Top">
            <div className="return-to-top">
              <i className="fa fa-angle-up " id="scroll-top" data-toggle="tooltip" data-placement="top" title="Back to Top"></i>
            </div>
          </div>
        </footer>
      </body>
	
    </>

  );
}

export default Layout;
