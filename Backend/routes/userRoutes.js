const express = require('express');
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
const userModel=require("../model/userModel");
const jwt=require('jsonwebtoken');

router.post('/login',async(req,res)=>{
   try {
        const user=await userModel.findOne({username:req.body.username});
            if (!user) {
            res.status(404).send('User not found')
        }
        else{
            if (user.password==req.body.password) {
                const payload={username:user.username,password:user.password}   
             const token=jwt.sign(payload,'empapp');//empapp is key for encription
             
              res.status(200).send({message:'Login successful',token:token}) ; 
            }
            else{
                res.status(404).send('Invalid credentials');
            }
        }
    } catch (error) {
        res.status(404).send('Server error');
    }
})


module.exports=router;