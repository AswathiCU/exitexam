import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom';
import './Login.css'
import axios from 'axios'

const Login = () => {



     const [user,setUser]=useState(); //store user inputs
     const navigate = useNavigate()

     const inputHandler=(e)=>{ // handle the each events happaned in the textfield
        setUser({...user,[e.target.name]:e.target.value})
        console.log(user);
     }

     const addHandler=()=>{
        console.log(user);
        
       axios.post('http://localhost:3000/user/login',user).then((res)=>{
            //console.log(res);
           alert(res.data.message);//message field contain login successfull
           if(res.data.token){
              localStorage.setItem('logintoken',res.data.token);
               navigate('/e');
           }
           
           
        }).catch((error)=>{
         // console.log(error);
          console.log(error.message);
        })
     }

  return (
    <div className='log'>
        <Box>
        <Typography variant='h5'>Admin Login</Typography>
        <br />
        <div>
        <TextField fullWidth label="Username" name="username" onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Password" name="password" type='password' onChange={inputHandler}></TextField>
        </div>
        <br />
        <Button id='btn' fullWidth variant='contained' onClick={addHandler}>Login</Button><br/><br />
        Don't have an account? Signup
       </Box>
       
    </div>
  )
}

export default Login