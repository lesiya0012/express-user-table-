const express= require('express');
const  cors=require('cors');
const userRoute=require('./userRoute')
const app=express()
const port=3000


var corsOptions = {
  origin: 'http://localhost:5173/',}



app.use('/users',userRoute)

app.listen(port,()=>{
  console.log(`successfully running on http://localhost:${port}`)
})