//! Router level middleware

//? example 1 : basic router middleware
// const express=require('express')
// const app=express()

// const router=express.Router()

// //Endpoint/api create
// router.get("/about",(req,res)=>{
//     res.send("Yasir is an Employee")
// })

// //Mounting
// app.use("/student",router)



// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


//? example 1 : create router level middleware
const express = require("express")
const app = express()

const router = express.Router()

router.use((req,res,next)=>{
    if(req.query.role ==="admin"){
        next()
    }else {
        res.send(
            {
                "error" : "Access Denied"
            }
        )
    }
})

router.get("/",(req,res)=>{
    res.send("All students data")
})

router.get("/about",(req,res)=>{
    res.send("Students info page")
})

router.get("/profile/:id",(req,res)=>{
    res.send(`Profile of student ${req.params.id}`)
})

app.use("/students",router)



app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running on port 3000");
})