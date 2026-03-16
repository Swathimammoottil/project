import React, { useEffect } from 'react'
import { useState } from 'react';

const CmpCategory = () => {
   const[clist,setCategoryList] =useState([]);
   const [formData,setFormData]=useState({cname:''})
   const getallCategory=()=>{
    fetch('http://localhost/kcmt_job_board/get_category.php')
    .then(result=>{
    return result.json();
    }).then(responds=>{
        setCategoryList(responds);
    })
   }
   useEffect(()=>{
    getallCategory()

   },[]

)
const save_category=(e)=>{
  e.preventDefault();
  const data=new FormData();
  data.append("cname",formData.cname);
  fetch('http://localhost/kcmt_job_board/save_category.php',{
    method:"POST",
 
    body:data
  }
  )
  .then((result)=>{return result.json();

  })
  .then((data)=>{
    if(data.Status)
    {
      getallCategory();
      
    }
    else
    {
      alert(data.Message)
    }
  })

}
const handle_change=(e)=>{
  let name=e.target.name;
        let value=e.target.value
        setFormData({
            ...formData,
            [name]: value
        });

}
const delete_category =(cid)=>{
  const data =new FormData();
  data.append("cid",cid);
  fetch('http://localhost/kcmt_job_board/delete_category.php',{
    method:"POST",
 
    body:data
  }
  )
  .then((result)=>{return result.json();

  })
  .then((data)=>{
    if(data.Status)
    {
      getallCategory();
      
    }else{
      alert(data.Message)
    }
  })

}
  return (
    <>
    {JSON.stringify(formData)}
    <div class="row">
       
        <div class="col-md-12">
            <div class="card">
                <div class="card">
                    <h5 class="card-header">Category</h5>
                    <div class="card-body">
                    <form class="row g-3" onSubmit={save_category}>
  <div class="col-auto">
    <label for="cname" >Category Name </label>
    
  </div>
  <div class="col-auto">
  
    <input onChange={ handle_change } type="text"  name="cname" class="form-control" />
  </div>
  <div class="col-auto">
    <button type="submit" class="btn btn-primary mb-3">Save</button>
  </div>
</form>
<table class="table table-boarder table-stripped">
  <thead>
    <th>SL NO</th>
    <th>CATEGORY</th>
    <th>ACTION</th>
  </thead>
  <tbody>
    {clist.map((item,index)=>(
      <tr>
        <td>{index+1}</td>
        <td>{item.cat_name}</td>
        <td>
          <button onClick={()=>{ delete_category(item.cat_id) }} class="btn btn-danger">Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
</div>
                    </div>

                </div>
            </div>
        </div>
        </> 
   
  )
}

export default CmpCategory;