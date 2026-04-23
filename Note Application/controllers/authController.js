//? controllers -> registration, verifyotp, login

const bcrypt = require('bcryptjs')

const User = require('../models/userSchema')
const Otp = require('../models/otpSchema')

const logger = require('../utils/Logger')


//? helper function
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString()
// ✅ 6-digit OTP (already correct)


//? Get: Register Page
exports.registerPage = (req, res) => {
    return res.render('auth/register', { title: "Register" })
}


//? POST :- register route
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existing = await User.findOne({ email }) 
        // ✅ fixed: FindOne -> findOne

        if (existing) {
            logger.warn(`Registration failed - ${email} already exists`) 
            // ✅ fixed template string

            return res.render("auth/register", {
                title: "Register",
                error: "Email already registered. Please login"
            }) 
            // ✅ fixed: added return to stop execution
        }

        const hashed = await bcrypt.hash(password, 10) 
        // ✅ fixed: bcrypt(password,10) -> bcrypt.hash()

        await User.create({ name, email, password: hashed })

        const otp = generateOtp()

        const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

        await Otp.deleteMany({ email }) 
        // ✅ fixed: otp -> Otp (model)

        await Otp.create({ email, otp, expiresAt })

        logger.info(`OTP generated for ${email} --> ${otp}`)

        res.render('auth/verifyOtp', {
            title: 'Verify OTP',
            email,
            devOtp: otp 
            // ✅ fixed: missing comma issue earlier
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

//? GET: verify otp page
exports.verifyOtpPage = (req, res) => {
    res.render('auth/verifyOtp', {
        title: 'Verify OTP',
        email: req.query.email
    })
}
// ✅ fixed: separated GET and POST (no overwrite)


//? POST: verify otp
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body

        const record = await Otp.findOne({ email })

        if (!record) { 
            // ✅ fixed: !req -> !record
            logger.warn(`Otp verification failed - no OTP found for ${email}`)

            return res.render('auth/verifyOtp', {
                title: 'Verify OTP',
                email,
                error: 'OTP expired or not found. Register again'
            })
        }

        if (!otp || record.otp !== otp.trim()) { 
            // ✅ added safety check for undefined otp
            logger.warn(`Otp verification failed - wrong OTP for ${email}`)

            return res.render('auth/verifyOtp', {
                title: 'Verify OTP',
                email,
                error: 'OTP incorrect. Register again'
            })
        }

        if (new Date() > record.expiresAt) {
            await Otp.deleteMany({ email })

            logger.warn(`Otp expired for ${email}`)

            return res.render('auth/verifyOtp', {
                title: 'Verify OTP',
                email,
                error: 'OTP expired. Register again'
            })
        }

        await User.updateOne({ email }, { isVerified: true }) 
        // ✅ fixed: findByIdAndUpdate -> updateOne

        await Otp.deleteMany({ email })

        logger.info(`OTP verification successful ${email}`) 
        // ✅ fixed template string

        res.redirect("/auth/login?verified=true") 
        // ✅ fixed: added leading /

    } catch (err) {
        logger.error(`OTP verify error: ${err.message}`)

        res.render('auth/verifyOtp', {
            title: 'Verify OTP',
            email: req.body.email,
            error: 'Something went wrong'
        })
    }
}


//!---------------------- Login Page --------------------------//

exports.loginPage = (req, res) => {
    const verified = req.query.verified === 'true'
    const loginRequired = req.query.msg === 'login_required'

    res.render('auth/login', {
        title: "Login",
        verified,
        loginRequired
    })
}


//!--------------------- POST Login ---------------------//

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body 
        // ✅ fixed: pasword -> password

        const user = await User.findOne({ email })

        if (!user) { 
            // ✅ fixed: !User -> !user
            logger.warn(`Login failed, User not found for : ${email}`)

            return res.render("auth/login", {
                title: "Login",
                error: "Invalid username or password"
            })
        }

        if (!user.isVerified) {
            logger.warn(`Login blocked, User not verified for : ${email}`)

            return res.render("auth/login", {
                title: "Login",
                error: "Verify your email first"
            })
        }

        const match = await bcrypt.compare(password, user.password) 
        // ✅ fixed: pssword -> password

        if (!match) {
            logger.warn(`Login failed, wrong password entered for : ${email}`)

            return res.render("auth/login", {
                title: "Login",
                error: "Enter correct password"
            })
        }

        req.session.userId = user.id 
        req.session.userName = user.name 
        // ✅ fixed: user_ -> user

        logger.info(`User logged in: ${email}`)

        res.redirect("/")

    } catch (err) {
        logger.error(`Login error : ${err.message}`)

        return res.render("auth/login", {
            title: "Login",
            error: "Something went wrong" 
        })
    }
}


//!-------------- Logout --------------//

exports.logout = (req, res) => {
    const name = req.session.userName

    req.session.destroy() 
    // ✅ fixed: req,session.destroy() -> req.session.destroy()

    logger.info(`User logged out : ${email}`) 

    res.redirect("/auth/login") 
    // ✅ fixed: added leading /
}