import logo from './logo.svg';
import React, {useState} from 'react'; 
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Layout from './Layout';
import CmpLogin from './page/CmpLogin';
import CmpRegistration from './page/CmpRegistration';

import UserDashboard from './page/UserDashboard';
import Item from './page/Item';
import Admin from './page/Admin';
import UsersDetails from './page/UsersDetails';
import ItemsDetails from './page/ItemsDetails';
import Visitor from './page/Visitor';
import Username from './page/Username';
import Itemname from './page/Itemname';
import Searchitem from './page/Searchitem';
function App()
 {
  return (
    <div class="app">
      <BrowserRouter>
      <Routes>
        
      <Route path='/' element={<Layout/>}/ > 
      <Route path='/login' element={<CmpLogin/>}/ > 
      <Route path='/registration' element={<CmpRegistration/>}/ >
      
      <Route path='/userdashboard' element={<UserDashboard/>}/ >
      <Route path='/item' element={<Item/>}/ >
      <Route path='/admin' element={<Admin/>}/ >
      <Route path='/usersdetails' element={<UsersDetails/>}/  >
      <Route path='/itemsdetails' element={<ItemsDetails/>}/>
      <Route path='/username' element={<Username/>}/ >
<Route path='/search/:id' element={Searchitem}/>
      <Route path='/itemname' element={<Itemname/>}/ >


      
      </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
