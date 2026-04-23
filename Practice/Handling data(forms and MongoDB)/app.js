//? Handling form data
/* 
const express = require("express")
const app = express()
const path = require("path")

app.use(express.urlencoded({extended : true}))

app.get("/",(req,res)=>{
    res.send("Go to registration page.")
})

app.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,"register.html"))
})

app.post("/register",(req,res)=>{
    console.log(req.body);
    res.send("Data recieved!")
})

app.listen(3000,(err)=>{
    if (err) throw err
    console.log("server is running at http://localhost:3000");
}) 
*/

//? Using Mongodb
const express = require("express")
const app = express()
const path = require("path")
const mongodb = require("mongodb").MongoClient

//connecting to mongodb database
let projectDb
let connectDb = async ()=>{
    let client = await mongodb.connect("mongodb://localhost:27017") //Connects to the MongoDB server running locally.
    projectDb = client.db("project") //Selects (or creates if not exists) a database named "Project".
    console.log("DB connected successfully");
    await projectDb.createCollection("users")
    console.log("Users collection is created successfully");
}
connectDb()

app.use(express.urlencoded({extended : true}))

app.get("/",(req,res)=>{
    res.send("Go to registration page.")
})

app.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,("/register.html")))
})

app.post("/register", async (req,res)=>{
    console.log(req.body);
    await projectDb.collection("users").insertOne(req.body)
    res.send("<h1>Data recieved</h1>")
})

app.get("/allusers", async (req,res)=>{
    let user = await projectDb.collection("users").find().toArray()
    res.send(user)
})

app.get("/displayusers",async (req,res)=>{
    let users = await projectDb.collection("users").find().toArray()

    let output = "<h1>All users</h1>"
    users.forEach(user=>{
        output+= `
            <p>
                <strong>Name : ${user.name}</strong><br><br>
                <strong>Email : ${user.email}</strong><br><br>
                <strong>Lucky number : ${user.num}</strong><br><br>
            </p>
        `
    })
    res.send(output)
})

app.listen(3000,(err)=>{
    if (err) throw err
    console.log("server is running at http://localhost:3000");
}) 