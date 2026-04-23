const {Schema,model}=require('mongoose')

const OtpSchema=new Schema(
    {
        email:{type:String,required:true},
        otp:{type:String,required:true},
        expiresAt:{type:Date,required:true}
    }
)

OtpSchema.index({expiresAt:1},{expireAfterSeconds:0})

module.exports=model('Otp',OtpSchema)