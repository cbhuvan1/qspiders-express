//!===TYPES OF MIDDLEWARES=============
/*
1.APPLICATION LEVEL MIDDLEWARE
2.ROUTER LEVEL MIDDLEWARE
3.ERROR HANDLING MIDDLEWARE
4.BUILTIN MIDDLEWARES
5.THIRD PARTY MIDDLEWARES.


*/
//!================================================
//?  1.APPLICATION LEVEL MIDDLEWARE:---
/*
APPLICATION LEVEL MIDDLEWARE IS BOUND DIRECTLY TO EXPRESS APP OBJECT AND CONTROLS HOW EVERY REQUEST FLOWS THROUGH THE APPLICATION.

MIDDLEWARE FOR ALL REQUEST:-app.use()
    1.IT CAN RUN FOR EVERY REQUEST.
    2.IT RUNS FOR EVRY ROUTE
    3.IT EXECUTES IN THE ORDER OF DEFINITION(It runs in the same sequence in which the middleware functions are defined in the code.)

*/


// //? EXAMPLE 1:- GLOBAL LOGGER MIDDLEWARE..
// const express=require('express')
// const app=express()

// //Middleware for logging url,method
// app.use(
//     (req,res,next)=>{
//         console.log("Request url :",req.url)
//         console.log("Request method",req.method)
//         next()
//     }
// )

// app.get("/",(req,res)=>{
//     res.send("Home  Page")
// })

// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


// //? EXAMPLE 2:-app.method for route+middleware
// const express=require('express')
// const app=express()



// app.get("/",
//     (req,res,next)=>{
//         console.log("Middleware for route in just one menthod")
//         next()
//     },
//     (req,res)=>{
//     res.send("Home  Page")
//     }
// )

// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


//? EXAMPLE 3 :-MIddleware chaining
// const express=require('express')
// const app=express()


// function firstMiddleware(req,res,next){
//     console.log("First Middleware")
//     next()
// }

// function secondMiddleware(req,res,next){
//     console.log("second Middleware")
//     next()
// }


// function routeHandler(req,res,next){
//     res.send("Final response is Received")
//     next()
// }

// //Mounting middlewares+routing
// app.get("/chain",firstMiddleware,secondMiddleware,routeHandler)

// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })


//!================================================
//?  2.Router LEVEL MIDDLEWARE:---
/*
It is similar to Applicaion level middleware but instead of express app object,it will be attached to directly express.Router()

express.Router():--
It is mini express router function which handles:-
    1.Routing
    2.Use for middleware.
    3.Mount all the routes

Why this middleware is needed?
we can apply middlewares to specific routes groups which improves clean code and increases modularity of the code.

*/

// //? Example 1:- Basic router level middlewares

// const express=require('express')
// const app=express()

// const router=express.Router()

// //Endpoint/api create
// router.get("/about",(req,res)=>{
//     res.send("Yasir is an Employee")
// })

// //Mounting
// app.use("/student",router)



// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })



// //? Example 2:- Create router level middlewares
// //router.use

// const express=require('express')
// const app=express()

// const router=express.Router()

// router.use(
//     (req,res,next)=>{
//         console.log("Router level middleware Running")
//         next()
//     }
// )


// //Endpoint/api create
// router.get("/dashboard",(req,res)=>{
//     res.send("<h1>Client requires BA</h1>")
// })

// //Mounting
// app.use("/manager",router)



// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })



// //? Example 3:- Create multiple Mounting router level middlewares
// //user,product mounted-->list 

// const express=require('express')
// const app=express()

// const userRouter=express.Router()
// const productRouter=express.Router()

// userRouter.use(
//     (req,res,next)=>{
//         console.log("user Router level middleware Running")
//         next()
//     }
// )


// //Endpoint/api create
// userRouter.get("/list",(req,res)=>{
//     res.send("<h1>User lists fetched</h1>")
// })


// productRouter.use(
//     (req,res,next)=>{
//         console.log("products Router level middleware Running")
//         next()
//     }
// )


// //Endpoint/api create
// productRouter.get("/list",(req,res)=>{
//     res.send("<h1>products lists fetched</h1>")
// })


// //Mounting
// app.use("/user",userRouter)
// app.use("/product",productRouter)



// app.listen(3000,(err)=>{
//     if (err) throw err
//     console.log("Server running at http://localhost:3000")
// })



//!===========================================================
//? 3. ERROR HANDLING MIDDLEWARE:--
/*
IT IS SPECIAL MIDDLEWARE WHICH CATCHES THE ERROR AND SENDS PROPER RESPONSES,PREVENTS SERVER CRASHES.

THIS MIDDLEWARE ACCEPTS 4 PARAMETERS:--
app.use(err,req,res,next)

*/

//? Example 1:--Basic error middleware
/* 
const express=require('express')
const app=express()

app.get("/",(req,res)=>{
    res.send("HOme page")
})

app.use(
    (err,req,res,next)=>{
        console.error("Error message:",err.message)
        res.status(400).send("Something went wrong")
    }
)

app.listen(3000,(err)=>{
    if (err) throw err
    console.log("Server running at http://localhost:3000")
})
*/


//? Example 2:- error handling middleware
/* 
const express = require('express')
const app = express()

app.get("/error",(req,res,next)=>{
    const err = new Error("Unauthorised access")
    next(err)
})

app.use((err,req,res,next)=>{
    console.error("Error caught:",err.message);
    res.status(400).send(err.message)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
}) 
*/


//? Example 3:- custom status code handling--> authentication checks
/* 
const express = require('express')
const app = express()

app.get("/login",(req,res,next)=>{
    let isAuthenticated = true
    if (!isAuthenticated){
        const err = new Error("Unauthorised access")
        err.status=401
        return next(err)
    }
    res.send("login successful")
})

app.use((err,req,res,next)=>{
    const statusCode = err.status||500
    res.status(statusCode).send(err.message)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
}) 
*/


//!==================================================================================================
//? 4. Built-in middleware -> it is provided directly by expressjs and we dont need third party packages to use these. 
// They can handle common task like:
// - 1. parsing request body
// - 2. handle form data
// - 3. serving static file 



//? Example 1. express.json() :- it parses request body with incoming JSON payload (set of data) and converts json---?javascript objects and finally it stores data in request body
/* 
const express = require('express')
const app = express()

app.use(express.json())

app.post("/user",(req,res)=>{
    console.log(req.body);
    res.send(`User ${req.body.name} registered`)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
}) 
*/


//? Example 2. it passes form data
/* 
const express = require('express')
const app = express()
const path = require("path")

app.use(express.urlencoded({extended:true}))

app.get("/",(req,res)=>{
    res.send("Go to /register url for registration")
})

app.get("/register",(req,res)=>{
    res.send(path.join(__dirname,"4.1_register.html"))
})

app.post("/register",(req, res)=>{
    console.log(req.body)
    res.send("<h1>Data received</h1>")
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
}) 
*/


//? Example 3. express.static()
// - it serves all the static files (HTML,CSS,JS) to be accessible by expressjs server
/* 
const express = require('express')
const app = express()
app.use(express.json())
app.use(express.static("public"))

app.post("/user", (req,res)=>{
    console.log(req.body);
    res.send(`User $(req.body.name) registered`)
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
})
*/

//!=====================================================================================================
//? Example 5. third party middleware
// - these middlewares needs to be installed via external installations......which these will be extend express functionality
// - npm install package-name
// - TPM intercept request, perform some common task to reduce the boilerplate code
/* 
Examples:
1. morgon
2. body-parser
3. cors
4. helmet
*/


// 1. morgan - for every https request it shows url, method, response(ms), and helps in debugging
/* 
const express = require('express')
const app = express()
const morgan = require("morgan")

app.use(express.json())
app.use(morgan('dev'))

app.get("/",(req,res)=>{
    res.send("Morgan middleware used")
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
})
*/

// 2. body-parser - 
/* 
it is depricated now and it used until the express 4.10 after that version we are using directly express method

express.urlencoded
*/


// 3. helmet() - security
// it protects by setting various HTTP to defend against various web attackers 
/* 
const express = require('express')
const app = express()
const helmet = require("helmet")

app.use(helmet())

app.get("/",(req,res)=>{
    res.send("Helmet middleware used")
})

app.listen(3000,(err)=>{
    if(err) throw err
    console.log("Server running at http://Localhost:3000");
})
*/