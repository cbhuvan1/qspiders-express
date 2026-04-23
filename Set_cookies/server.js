const express = require("express")
const cookieParser = require("cookie-parser")
const app = express()

app.use(express.urlencoded({extended:true}))

app.use(cookieParser())

//? set engine to ejs
app.set("view engine","ejs")
 
app.get("/",(req,res)=>{
    res.render("home")
})

app.get('/login',(req,res)=>{
    res.render("login")
})

app.post('/login', (req, res) => {
    const { name, password } = req.body;

    // Create the cookie (This is how the data survives the "jump" to the next page)
    res.cookie("user", { name, password });

    // Just redirect to the URL. Don't try to pass {user} here.
    res.redirect('/profile'); 
});

app.get('/profile', (req, res) => {
    // Access the 'user' cookie we set during login
    const userData = req.cookies.user;

    if (!userData) {
        // If no cookie exists, send them back to login
        return res.redirect('/login');
    }

    // Pass the cookie data to the profile.ejs template
    res.render("profile", { user: userData });
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
})