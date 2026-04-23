const express = require("express")
const app = express()
const ejs = require("ejs")
const multer = require("multer")

app.set("view engine","ejs")

const storage = multer.diskStorage(
    {
        destination : function (req,res,cb){
            cb(null,"uploads")
        },
        filename : function(req,file,cb){
            cb(null,Date.now() + "_" + file.originalname)
        }
    }
)

const upload = multer({storage : storage})

app.get("/",(req,res)=>{
    res.render("upload")
})

app.post("/upload",upload.single("image"),(req,res)=>{
    console.log(req.file);
    res.render("success",{ name : req.file.filename})
})

app.use(express.static("uploads"))

app.use("/uploads", express.static("uploads"))


app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running at port 3000");
})