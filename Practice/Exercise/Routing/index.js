const express = require("express")
const app = express()
const menu = require("./routes/menu")

let PORT = 3000

app.use('/menu',menu)

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})