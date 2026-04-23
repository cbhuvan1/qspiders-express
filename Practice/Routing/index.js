const express = require("express");
const app = express();
const birds = require("./Routing/birds")


app.use('/birds',birds)

/* 
app.get('/',(req,res)=>{
    res.send("Hello World!")
}) 
*/

/* 
app.get('/user/:userId/book/:bookId',(req,res)=>{
    res.send(req.params);
})
*/

/* 
app.get('/user/:id',(req,res,next)=>{
    if(req.params.id === "0"){
        return next ('route')
    }
    res.send(`User ${req.params.id}`)
})

app.get('/user/:id',(req,res)=>{
    res.send("Special handler for the user.")
})
*/

//?More than one callback function can handle a route (make sure you specify the next object). For example:
/* 
app.get('/example',(req,res,next)=>{
    console.log("the response will be send by next function");
    next()
},(req,res)=>{
    res.send("Hehe!")
}) 
*/

//? An array of callback functions can handle a route. For example:
/* 
const cb0 = (req,res,next)=>{
    console.log("CB0");
    next()
}

const cb1 = (req,res,next)=>{
    console.log("CB1");
    next()
}

const cb2 = (req,res)=>{
    res.send("Hello from CB")
}

app.get('/example/c',[cb0,cb1,cb2])
*/

//? You can create chainable route handlers for a route path by using app.route()
/* 
app.route("/book")
  .get((req, res) => {
    res.send("Get a random book");
  })
  .post((req, res) => {
    res.send("Add a book");
  })
  .put((req, res) => {
    res.send("Update the book");
  });
*/




app.listen(4000, () => {
  console.log("server running on port 4000");
});
