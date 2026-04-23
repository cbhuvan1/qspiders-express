const express = require('express')
const app = express()
const cors = require("cors")

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5174",
    credentials:true
}))

app.get('/api/message',(req,res)=>{
    console.log("Request received");
    res.json({
        message : "This is a message from backend"
    })
})

app.listen(5000,()=>{
    console.log("server running on port 5000");
})