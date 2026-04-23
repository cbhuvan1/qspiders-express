const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { protect, authorise } = require("../middlewares/auth")

const router = express.Router()
const JWT_SECRET = "mysecret"

const users = []

// register
router.post("/register", async (req,res)=>{
    const {name,email,password,role} = req.body

    const hashedPassword = await bcrypt.hash(password,10)

    users.push({
        name,
        email,
        password: hashedPassword,
        role: role || "user"
    })

    res.json({message : "user registered"})
})

// login
router.post("/login", async (req,res)=>{
    const {email,password} = req.body

    const foundUser = users.find(u => u.email === email)
    if(!foundUser) return res.json({message: "user not found"})

    const match = await bcrypt.compare(password, foundUser.password)
    if(!match) return res.json({message : "Wrong password"})

    const token = jwt.sign(
        { email: foundUser.email, role: foundUser.role },
        JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token)
    res.json({message:"Logged in"})
})

// profile
router.get('/profile', protect, (req,res)=>{
    res.json({
        message:"Welcome profile",
        user : req.user
    })
})

// admin
router.get("/admin", protect, authorise("admin"), (req,res)=>{
    res.json({message:"Admin access Granted"})
})

module.exports = router


/* 
const express = require("express")
const bcrypt = require("bcryptjs")

const jwt = require("jsonwebtoken")
const {protect,authorise} = require("../middlewares/auth")

const router = express.Router()
const JWT_SECRET = "mysecret"


const users = []

// register
router.post("/register",
    async (req,res)=>{
        const {name,email,password,role} = req.body
        const hashedPassword = await bcrypt.hash(password,10)
        user.push({
            name,email,password:hashedPassword,
            role:role||"user"
        })
        res.json({message : "user registered"})
    }
)

//? Login
router.post("/login",async(req,res)=>{
    const {email,password} = req.body

    const user = await users.find(u=>u.email===email)
    if(!user) return res.json({message: "user not foind"})

    const match = await bcrypt.compare(password,user.password)
    if(!match) return res.json({message : "Wrong password"})

    //? create jwt token
    const token = jwt.sign({
        email:user.email,role:user.role
    },JWT_SECRET,{expiresIn:"1d"}
)
    //store token in cookies
    res.cookie("token",token)
    res.json({message:"Logged in"})
})

//? profile
router,get('/profile',(req,res)=>{
    res.json({
        message:"Welcome profile",
        user : req.user
    })
})

//? access for admin only
router.get("/admin",protect,authorise("admin"),(req,res)=>{
    res.json({message:"Admin access Granted"})
}) */