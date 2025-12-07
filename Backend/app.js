const express= require('express');
const app=new express();
const cors=require('cors')
require('dotenv').config();
require('./db/connection');
const emproute=require('./routes/feedbackRoutes');
const userRoute=require('./routes/userRoutes');
const PORT=process.env.PORT;
app.use(cors());
app.use('/emp',emproute);
app.use('/user',userRoute);
app.listen(PORT,()=>{
    console.log(`Server is running on PORT number ${PORT}`)
})