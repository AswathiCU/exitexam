import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import './Feedbackform.css'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from '../../axiosInterceptor';


const FeedbackForm = () => {
   

const [post,setPost]= useState({
   name:"",
    email:"",
    designation:"",
  });
  const navigate=useNavigate();


  const location=useLocation();
  useEffect(()=>{
    if (location.state!=null) {
      setPost({...post,name:location.state.val.name,
        email:location.state.val.email,
        designation:location.state.val.designation
      })
    } else {
      setPost({...post,name:'',
        email:'',
        designation:''
      })
    }
  },[])


  const inputHandler=(e)=>{
        setPost({...post,[e.target.name]:e.target.value})
        //console.log(user);
        
    }

    //const addHandler=()=>{
       //console.log(post);
        //navigate('/e')
        
    //}

    const addData=()=>{
      if (location.state!=null) {
        axiosInstance.put('http://localhost:3000/emp/edit/'+location.state.val._id,post).then((res)=>{
    //console.log(res);
    alert(res.data);
    navigate('/e');
   }).catch((error)=>{
    //console.log(error);
    alert(error.message);
   })
      } else {
         axiosInstance.post('http://localhost:3000/emp/addemp',post).then((res)=>{
    //console.log(res);
    alert(res.data);
    navigate('/e');
   }).catch((error)=>{
    //console.log(error);
    alert(error.message);
   })
   }

      //axios.post('http://localhost:3000/emp/addemp',post).then((res)=>{
    //console.log(res);
    //alert(res.data);
    //navigate('/e');
   //}).catch((error)=>{
    //console.log(error);
    //alert(error.message);
   //})
  
    };

  return (
    <div className='blog'>

        <Box>
        <Typography variant='h5'>Feedback Form</Typography>
        <br />
        <div>
        <TextField fullWidth label="Course Name" name="name" value={post.name} onChange={inputHandler} ></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Feedback comments" name="email" value={post.email} onChange={inputHandler} ></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Feedback Rating" name="designation" value={post.designation} onChange={inputHandler} ></TextField>
        </div><br />
       
        <Button fullWidth variant='contained' onClick={addData} >Submit</Button>
       </Box>

    </div>
  )
}

export default FeedbackForm