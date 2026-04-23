const express = require("express")
const router = express.Router()

const timeLog = (req,res,next)=>{
    console.log("Menu accessed at : ",Date.now());
    next()
}

router.use(timeLog)

router.get("/:item",(req,res,next)=>{
    console.log(req.params.item);
    if(req.params.item ==="biryani"){
        return next("route")
    }
    res.send(`Serving up delicious ${req.params.item}`)
})

router.get("/:item",(req,res)=>{
    res.send(`you found the Chef's Secret Dish : ${req.params.item}`)
})

module.exports = router