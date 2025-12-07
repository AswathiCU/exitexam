const mongoose=require('mongoose');
const schema=mongoose.Schema({
    username:String,
    password:String,
    
})

const UserData=mongoose.model('userdata',schema);
module.exports=UserData;