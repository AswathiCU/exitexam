const mongoose=require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.mongodb_url).then((res)=>{
    console.log('Connected');
}).catch(()=>{
    console.log('Not connected');
})