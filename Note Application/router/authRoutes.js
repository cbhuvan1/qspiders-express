const {Router} = require("express")

const router = Router()
const auth = require('../controller/authController')

//Register
router.get('/register', auth.registerPage)
router.post('/register', auth.register)

//Verify OTP
router.get('/verify-otp',auth.verifyOtpPage)
router.post('/verify-otp',auth.verifyOtp)

//Login page
router.get('/login',auth.loginPage)
router.post('/login',auth.login)

//logout
router.get('/logout',auth.logout)

module.exports=router