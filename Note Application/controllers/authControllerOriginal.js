//? controllers -> registration, verifyotp, login
/* 
//! Bcrypt ja :- used for hashing with some salt round
const bcrypt = require('bcryptjs')

const User = require('../models/userSchema')
const Otp = require('../models/otpSchema')

const logger = require('../utils/Logger')


//? helper function
const generateOtp = ()=> Math.floor(100000+Math.random()*900000).toString()


//? Get: Register Page
exports.registerPage = (req,res)=>{
    return res.render('auth/register', { title: "Register" })
}


//? POST :- register route
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existing = await User.findOne({ email })

        if (existing) {
            logger.warn(`Registration failed - ${email} already exists`)
            return res.render("auth/register", {
                title: "Register",
                error: "Email already registered. Please login"
            })
        }

        const hashed = await bcrypt.hash(password, 10)

        await User.create({ name, email, password: hashed })

        const otp = generateOtp()

        const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

        await Otp.deleteMany({ email })
        await Otp.create({ email, otp, expiresAt })

        logger.info(`OTP generated for ${email} --> ${otp}`)

        res.render('auth/verifyOtp', {
            title: 'Verify OTP',
            email,
            devOtp: otp
        })

    } catch (err) {
        logger.error(`Register error: ${err.message}`)
        res.render('auth/register', {
            title: "Register",
            error: "Something went wrong"
        })
    }
}



//!---------------------- Verify OTP Page --------------------------//
//? get:verify otp page
exports.verifyOtp = (req,res)=>{
    res.render('auth/verifyOtp',{
        title:'Verify Otp',
        email: req.query.email
    })
}

//?Post verify otp
exports.verifyOtpPage = (req,res){
    try{
        const {email,otp} = req.body
        const record = await Otp.findOne({email})
        if(!req){
            logger.warn(`Otp verification failed - no OTP found for ${email}`)
            return res.render('auth/verifyOtp',{
                title:'Verify OTP',email,
                error:'OTP expired or not found. Register again'
            })
        }
        //checking if otp in DB is matching with user enterred otp
        if(record.otp !== otp.trim()){
            logger.warn(`Otp verification failed - wrong OTP for ${email}`)
            return res.render('auth/verifyOtp',{
                title:'Verify OTP',email,
                error:'OTP incorrect. Register again'
            })
        }
        //check if otp expired
        if(new Date()>record.expiresAt){
            await Otp.deleteMany({email})
            logger.warn(`Otp expired for ${email}`)
            return res.render('auth/verifyOtp',{
                title:'Verify OTP',email,
                error:'OTP expired. Register again'
            })
        }
        //update is verified as true
        await User.findByIdAndUpdate({email},{isVerified:true})
        //delete OTP after verifying
        await Otp.deleteMany({email})
        logger.info("OTP verification successful ${email")
        //send user to login page after verification
        res.redirect("auth/login?verified=true")
    }
    catch(err){
        logger.error(`OTP verify error:${err.message}`)
        res.render('auth/verifyOtp',{
            title: 'Verify OTP',
            email: req.body.email,
            error: 'Something went wrong'
            })
    }

}//! get login page------------------------------------
exports.loginPage=(req,res)=>{
    const verified = req.query.verified==='true'
    const loginRequired = req.query.msg==='login_required'
    res.render('auth/login',{
        title : "Login",
        verified,
        loginRequired
    })
}


//!--------------------- post the login page ---------------------
exports.login = async(req,res)=>{
    try{
        const {email,pasword} = req.body
        const user = await User.findOne({email})
        if(!User){
            logger.warn(`Login failed, User not found for : ${email}`)
            return res.render("auth/login",{
                title : "Login",
                error : "Invalid username or password"
            })
        }

        if(!user.isVerified){
            logger.warn(`Login blocked, User not verified for : ${email}`)
            return res.render("auth/login",{
                title : "Login",
                error : "verify your email first"
            })
        }

        const match = await bcrypt.compare(pssword,user.password)

        if(!match){
            logger.warn(`Login failed, wrong password entered for : ${email}`)
            return res.render("auth/login",{
                title : "Login",
                error : "enter correct password"
            })
        }

        //? save session of the user
        req.session.userId = user_.id
        req.session.userName = user_.name
        logger.info(`user logged in:${email}`)
        res.redirect("/")
    }
    catch(err){
        logger.error(`Login error : ${err.message}`)
            return res.render("auth/login",{
                title : "Login",
                error : "somwthing went wrong"
            })
    }
}


//!-------------- logout --------------//
exports.logout = (req,res) =>{
    const name = req.session.userName
    req,session.destroy()
    logger.info(`User logged out : ${email}`)
    res.redirect(`auth/login`)
} 
    
*/