
//! SERVING HTML FILES

//? Storing data in terminal
// const express=require('express')
// const app=express()
// const path=require('path')

// app.use(express.urlencoded({extended:true}))

// app.get("/",(req,res)=>{
//     res.send("Go to /register url for registeration")
// })

// app.get("/register",(req,res)=>{
//     res.sendFile(path.join(__dirname,"4.1_register.html"))
// })


// app.post("/register",(req,res)=>{
//     console.log(req.body)
//     res.send("<h1>Data received</h1>")
// })



// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


//? Storing the form data in the MOngodb Database
//! iNstall mongodb module--> npm install mongodb

const express = require('express')
const app = express()
const path = require('path')
const mongodb = require('mongodb').MongoClient


// Connect to mongodb Database
let projectDb;

const connectDb = async () => {
    let client = await mongodb.connect("mongodb://localhost:27017")  //Connects to the MongoDB server running locally.
    projectDb = client.db("Project")    //Selects (or creates if not exists) a database named "Project".
    console.log("Project Db is connected")

    await projectDb.createCollection("users")
    console.log("users collection is created")
}

connectDb()

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.send("Go to /register url for registeration")
})

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "4.1_register.html"))
})

app.post("/register", async (req, res) => {
    console.log(req.body)
    await projectDb.collection("users").insertOne(req.body)
    res.send("<h1>Data received</h1>")
})

app.get("/alluser", async (req, res) => {
    let user = await projectDb.collection("users").find().toArray() //retrieves all documents (records) from the "users" collection in MongoDB and converts them into a JavaScript array.
    res.send(user)
})

app.get("/displayUsers", async (req, res) => {
    let users = await projectDb.collection("users").find().toArray()

    let output = "<h1>All Users</h1>"
    users.forEach(user => {
        output += `
            <p>
                <strong>Name:</strong>${user.name || "N/A"}<br><br>
                <strong>Email:</strong>${user.email || "N/A"}<br><br>
                <strong>PhoneNumber:</strong>${user.PhoneNumber || "N/A"}<br><br>
                <strong>City:</strong>${user.city || "N/A"}<br><br>
            </p>
            <hr>
        `
    })

    res.send(output)
})

app.listen(3000, (err) => {
    if (err) throw err
    console.log("Server running at http://localhost:3000")
})