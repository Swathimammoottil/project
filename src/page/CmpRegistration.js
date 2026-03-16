import { useState } from "react";

function CmpRegistration(){
    let [formData,setFormData]=useState({
        full_name:'',
        address:'',
        phone:'',
        email:'',
        password:'',
        usertype:''
        
    });
    let handleChange=(e)=>{
        let name=e.target.name;
        let value=e.target.value
        console.log(name);
        setFormData({
            ...formData,
            [name]:value,
        });
        
      }
    
    
    const save_registration = (e) => {
        e.preventDefault();
    const data = new FormData();
    data.append("full_name", formData.full_name);
    data.append("address", formData.address);
    data.append("phone", formData.phone);
    data.append("email", formData.email);
    data.append("password", formData.password);

    data.append("usertype", formData.usertype);

    
        fetch('http://localhost/sales/saveregistration.php', {
          method: 'POST',
          body:data
      
        })
          .then((result) => result.json())
          .then((data) => {
            if(data.Status=="true"){
           alert("Registered successfully")
           setFormData({
            'full_name':'',
            'address':'',
            'phone':'',
            'email':'',
            'password':'',
           'usertype':''

            
          })
            }
            else{
              alert(data.Message)
    
            }
          })
         
      };


    
    return (
        <>
        <h1>Registration</h1>
        <div class="card">
             <div class="class-header">
                
             </div>
             <div class="card-body">
             <form class="row g-3" onSubmit={save_registration}>
                    <div class="form-group">
                        <label>Full Name</label>
                        <input onChange={handleChange} type="text" class="form-control" name="full_name" />
                    </div>

                    <div class="form-group">
                        <label>Address</label>
                        <input onChange={handleChange} type="text" class="form-control" name="address" />
                    </div>

                    <div class="form-group">
                        <label>Phone Number</label>
                        <input onChange={handleChange}type="text" class="form-control" name="phone" />
                    </div>
                    
                    
                    <div class="form-group">
                        <label>Email Id</label>
                        <input onChange={handleChange} type="text" class="form-control" name="email" />
                    </div>
                    
                    <div class="form-group">
                        <label>usertype</label>
                        <input onChange={handleChange} type="text" class="form-control" name="usertype" />
                    </div>
                    

                    <div class="form-group">
                        <label>password</label>
                        <input onChange={handleChange} type="password" class="form-control" name="password" />
                    </div>
                    
                    <div class="form-group pt-2">
                    <button type="submit" class="btn btn-primary mb-3">Save</button>
                    </div>
                    </form>
                 </div>
                 </div>
        </>
    )
}
export default CmpRegistration;