import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosInterceptor';
import './Dashboard.css'
import FeedbackIcon from '@mui/icons-material/Feedback';

const Dashboard = () => {

  const [data,setData]=useState([]);
  const navigate=useNavigate();
  useEffect(()=>{
    axiosInstance.get('http://localhost:3000/emp').then((res)=>{
      console.log(res.data)
     setData(res.data);
    }).catch((error)=>{
      console.log(error);
      
    })
  },[])

  function update_data(val) {
    navigate('/a',{state:{val}});
  }

  //delete data
  function delete_data(id) {
  axiosInstance.delete('http://localhost:3000/emp/delete/' + id).then((res) => {
      alert(res.data);
      // refresh blog list after deletion
      setData(data.filter((emp) => emp._id !== id));
    })
    .catch((error) => {
      console.log(error);
      alert("Error deleting ");
    });
}

  return (
    <div style={{padding:24}} className='employee'>
      <h2>Feedback Dashboard</h2>
    <Grid container spacing={1}>
      {data.map((row)=>(
    <Grid item xs={12} sm={6} md={4}>
             <Card sx={{ minWidth: 275, border:1, padding:1}}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.#263238', fontSize: 14 }}>
        Course Name:{row.name}
        </Typography>

         <Typography gutterBottom sx={{ color: 'text.#263238', fontSize: 14 }}>
       Course Feedback:{row.email}
        </Typography>
        <Typography variant="h5" component="div">
         
        </Typography>
        <Typography sx={{ color: 'text.#263238', mb: 1.5 }}>Feedback Rating:{row.designation}</Typography>
        
      </CardContent>
      <CardActions>
        <Button size="small" variant='contained' onClick={()=>{
            update_data(row)
          }}>Update</Button>
         <Button size="small"variant='contained'  onClick={() => delete_data(row._id)}>Delete</Button>
      </CardActions>
    </Card>
                   

 </Grid>
      ))}
</Grid>

    </div>
  )
}

export default Dashboard