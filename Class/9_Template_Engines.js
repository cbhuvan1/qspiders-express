
//!==============TEMPLATE ENGINES================
/*
TEMPLATE ENGINE:--
    A template engine allows you to turn static files in your application into dynamic content. At runtime, a template engine replaces variables and placeholders in your HTML files with actual values. It generates the final HTML to send to the client. By default, an Express application uses the Pug template engine. Whenver we serve static HTML file ,it willnot change the content dynamically.If u want to change ,we should use template engine. Still on so many application on the server side rendering apps are there which they are using Template engines.

*/


//? LIST OF TEMPLATE ENGINES:--
/*
1.JADE(pug)
2.VASH
3.EJS
4.MUSTACHE
5.DUST.JS
6.NUNJUCKS
7.HANDLEBARS
8.ATPL
9.HAML

*/

//!===================EJS=========================

//? EJS:-
/*
It is template engine which renders dynamic content to the client...HTML is going to be chanded dynamically.

Ex:---Real time dashboards,products listings etc.
*/

//?how to install ejs:-- npm install ejs


//! Example:--

// const express=require('express')

// const app=express()

// //set the ejs engine
// app.set("view engine","ejs")

// //It needs views folders where we are going to store Template engines
// app.set("views","./views")
// app.get("/",(req,res)=>{
//     const user="Aditya"
//     res.render("home",{name:user})
// })


// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })




//!   ==========PUG====================
//? PUG:---
/*
Intially it is called as JADE,later only it was renamed to PUG
It is template engine which renders dynamic content to the client...HTML is going to be chanded dynamically.

*/
//? Without PUG
/*
<html>
    <body>
        <h1>Hello</h1>
    </body>
</html>
*/
//? With PUG
/*
html
    body
        h1 Hello
*/



//?how to install pug:-- npm install pug


//! Example:--

// const express=require('express')

// const app=express()

// //set the pug engine
// app.set("view engine","pug")

// //It needs views folders where we are going to store Template engines
// app.set("views","./views")

// app.get("/",(req,res)=>{
//     res.render("index")
// })

// app.get("/users",
//     (req,res)=>{
//         const users=["Priya","Akshat","Aditya","Raj","Naveen"]
//         res.render("users",{userlist:users})
//     }
// )

// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


//!==================HANDLEBARS==============
//?Handlebars:---
/*
This is used to generate dynamic html files for the clients...
This handlebars allows to reuse layout,views,partials(footer,headers) and data binding...
These rae used to re-render the HTML content..
*/

//?how to install:-- npm install express-handlebars


const handlebars=require('express-handlebars')

const express=require('express')

const app=express()

app.engine("handlebars",handlebars.engine())


app.set("view engine","handlebars")

app.set("views","./views")

app.get("/",(req,res)=>{
    res.render("profile",{title:"ExpressJS"})
})


app.listen(3000,(err)=>{
    if (err) throw err
    console.log("Server running at http://localhost:3000")
})