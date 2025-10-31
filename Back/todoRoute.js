const express=require('express')
const route=express.Router();
const data=[{
    id:1,name:"lesiya",task:"study"},
    {id:2,name:"alexander",task:"work"}]
    
route.use("/",(req,res)=>{
    res.json({
        message:"success",
        data
    })
})
module.exports=route