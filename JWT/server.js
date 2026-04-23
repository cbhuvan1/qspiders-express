const express = require("express")
const cookieParser = require("cookie-parser")

const authRouter = require("./routes/auth")

const app = express()

app.use(express.json())

app.use(cookieParser())

//mounted all routes
app.use("/api",authRouter)

app.listen(3000,()=>{
    console.log("server runnning on port 3000");
})