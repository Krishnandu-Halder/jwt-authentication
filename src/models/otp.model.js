import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required:[true,'User is required']
    },otpHash:{
        type:String,
        required:[true,'OTP is required']
    },email:{
        type:String,
        required:[true,'Email is required']
    }
},{timestamps:true})

const otpModel = mongoose.model("otps",otpSchema)

export default otpModel;