//! Application level middlewares


//?example 1 : global logger middelware - app.use()
// const express = require("express")
// const app = express()

// app.use(
//     (req,res,next)=>{
//         console.log("URL : ",req.url);
//         console.log("Method : ",req.method);
//         next()
//     }
// )

// app.get("/",(req,res)=>{
//     res.send("Checking logger")
// })

// app.listen(3000,(err)=>{
//     if(err) throw err
//     console.log("server running at port 3000");
// })


//?example 2 : app.method() route middleware
// const express = require("express")
// const app = express()

// app.get("/",(req,res,next)=>{
//     console.log("Checking logger")
//     next()
// },(req,res)=>{
//     res.send("Middleware for routing.")
// })

// app.listen(3000,(err)=>{
//     if(err) throw err
//     console.log("server running at port 3000");
// })


//?example 3 : middleware chaining
const express = require("express")
const app = express()

function first (req,res,next){
    console.log("first");
    next()
}

function second (req,res,next){
    console.log("second");
    next()
}

function final (req,res){
    res.send("heythere!")
}

app.get("/",first,second,final)

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running at port 3000");
})