const express = require('express');
const router = express.Router();
const jwt=require('jsonwebtoken');
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
const empModel=require("../model/feedbackModel");

//Token verification
function verifytoken(req,res,next){
    let token=req.headers.token;
    try {
        if(!token) throw 'Unauthorized Access';
        else{
            const payload=jwt.verify(token,'empapp');
            if(!payload) throw 'Unauthorized Access'
            next();
        }
    } catch (error) {
        console.log(error);
        
    }
}

//Router API's
router.get('/',verifytoken,async(req,res)=>{
    try {
        const data=await empModel.find();
        res.status(200).send(data);
    } catch (error) {
       res.status(404).send('No data found'); 
    }
})

router.post('/addemp',verifytoken,async(req,res)=>{
    try {
        var item=req.body;
        const saveData=new empModel(item);
        await saveData.save();
        res.status(200).send('Feedback data added');
    } catch (error) {
         res.status(404).send('Error in data addition');
    }
})

router.put('/edit/:id',verifytoken,async(req,res)=>{
    try {
        await empModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).send('Updated successfully');
    } catch (error) {
       res.status(404).send('Data not updated'); 
    }
})

//Delete blog by ID
router.delete('/delete/:id',verifytoken, async (req, res) => {
    try {
        await empModel.findByIdAndDelete(req.params.id);
        res.status(200).send('Deleted successfully');
    } catch (error) {
        res.status(404).send('Error deleting blog');
    }
});


module.exports=router