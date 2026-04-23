//!Error handling middleware


//? example 1 - basic error handling middleware
/* 
const express = require("express")
const app = express()

app.use((err,req,res,next)=>{
    console.log("Error : ",err.message);
    res.status(400).send("Something went wrong")
})

app.get("/",(req,res)=>{
    res.send("Thos is error handling")
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running on port 3000");
}) 
*/

//? example 2
/* 
const express = require("express")
const app = express()

app.get("/error",(req,res,next)=>{
    const err = new Error("Unauthorized access")
    next(err)
})

app.use((err,req,res)=>{
    console.log("Error : ",err.message);
    res.status(500).send("wrong wrong!")
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running on port 3000");
})  
*/

//? example 3 - custom status code handling
const express = require("express")
const app = express()

app.get("/",(req,res,next)=>{
    let admin = false
    if(!admin){
        const err = new Error("Admin required")
        err.status = 401
        return next(err)
    }
    res.send("Welcome User!")
})

app.use((err,req,res,next)=>{
    const statusCode = err.status || 500
    res.status(statusCode).send(err.message)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running on port 3000");
}) 