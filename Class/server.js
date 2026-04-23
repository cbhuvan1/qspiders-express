//! storing data in mongodb
//? inatall mongodb module => npm install i mongodb

const express = require('express')
const app = express()
const path = require("path")
const mongodb = require("mongodb").MongoClient

//connect to mongodb database
let db;
const connectdb = async()=>{
    let client = await mongodb.connect("mongodb://localhost:27017")
    db = await client.db("Project")
    console.log("Project db is connected");
    await db.createCollection("users")
    console.log("user collection is created");
}

connectdb()

app.use(express.urlencoded({extended:true}))

app.get("/",(req,res)=>{
    res.send("Go to /register url for registration")
})

app.get("/register",(req,res)=>{
    res.send(path.join(__dirname,"4.1_register.html"))
})

app.post("/register",async(req, res)=>{
    console.log(req.body)
    await db.collection("users").insertOne(req.body)
    res.send("<h1>Data received</h1>")
})

app.get("/alluser",async(req,res)=>{
    let user = await db.collection("users").find().toArray()
    res.send(user)
})

app.get("/displayUsers",async(req,res)=>{
    let user = await db.collection("users").find().toArray()

    let output = "<h1>All users</h1>"
    users.forEach( users=> {
        output+=`
        <p>
            <strong>Name</strong>&{user.name||"N/A"}
            <strong>Email</strong>&{user.email||"N/A"}
            <strong>Number</strong>&{user.number||"N/A"}
            <strong>City</strong>&{user.City||"N/A"}
        </p>
        </hr>`
    })
    res.send(user)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
}) 