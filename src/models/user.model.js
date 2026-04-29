import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:[true,'user name is required'],
        unique:[true,'user name must be unique']
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:[true,'email must be unique']
    },
    password:{
        type:String,
        required:[true,'password is required']
    },
    verified:{
        type:Boolean,
        default:false
    }
});
const userModel = mongoose.model('User',userSchema);
export default userModel;