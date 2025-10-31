const express=require('express')
const route = express.Router();

route.get("/",(req,res)=>{
    res.send("these are the products")
})

route.post("/",(req,res)=>{
    const data= req.body
    res.send(`the products are:${JSON.stringify(data)}`)
})

module.exports= route