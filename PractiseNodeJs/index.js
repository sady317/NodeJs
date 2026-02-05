const express=require('express')
const app=express()

app.get('/',(req,res)=>{
    // res.send("hallo world")
    res.json({name:'sady chowdhury',Age:23,Id:39485})
    res.end()
})

app.listen(5000,()=>{
    console.log('server is running sucessfully')
})