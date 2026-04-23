const express = require("express")
const app = express()
const path = require("path")


app.use('/my_files', express.static(path.join(__dirname,"my_files")))

app.get("/",(req,res)=>{
    res.send("This is static.")
})


app.listen(3000,()=>{
    console.log("server running at port 3000");
})