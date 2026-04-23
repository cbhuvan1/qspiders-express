// Multer is a node.js middleware for handling multipart/form-data, which is primarily used for uploading files.
// make sure the the form has enctype="multipart/form-data"


const express = require("express")
const multer = require("multer")

const app = express()

app.set("view engine","ejs")


const storage = multer.diskStorage( // multer.diskStorage - This method defines a custom storage strategy for saving files locally
    {
        destination:function(req,res,cb){ 
            cb(null,"uploads")  //Determines the folder where files will be stored.
        },
        filename: function(req, file, cb){
  cb(null, Date.now() + "-" + file.originalname)    // renames the stored files so that there is no overlap of names
}
    }
)

const upload = multer({storage:storage})    // initializes multer and tells it to use the custom storage engine you defined earlier

app.get('/',(req,res)=>{
    res.render("upload")
})

app.post('/upload',upload.single("image"),(req,res)=>{
        console.log(req.file);
        res.render('success',{ imagename: req.file.filename })
    })

app.use(express.static("uploads"))

app.listen(3000,()=>{
    console.log("Server running on port 3000");
})