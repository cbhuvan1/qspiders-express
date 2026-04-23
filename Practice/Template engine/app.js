const express = require("express")
const app = express()
const ejs = require("ejs")
const { engine } = require("express-handlebars")

//? EJS:-
// app.set("view engine","ejs")

/* app.get("/",(req,res)=>{
    res.render("home",{user : "BIGGY"})
}) 
*/


//? PUG:-
/* 
app.set("view engine","pug")

app.get("/",(req,res)=>{
    res.render("about",{ message : "PUG" })
})
*/

//? Handlebars:-
/* 
app.engine("handlebars", engine({ defaultLayout: false }))

app.set("view engine","handlebars")

app.get("/",(req,res)=>{
    res.render("profile",{ engine : "Handlebars" })
})
*/

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("server running on port 3000");
})




