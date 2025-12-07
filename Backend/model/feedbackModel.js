const mongoose=require('mongoose');
const schema=mongoose.Schema({
    name:String,
    email:String,
    designation:String
})

const EmpData=mongoose.model('employee',schema);
module.exports=EmpData;