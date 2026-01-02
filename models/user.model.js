import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import crypto from "crypto"
import { type } from "os"
import { kMaxLength } from "buffer"
import { match } from "assert"
const userschema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        MaxLength:[50,"Name cannot be more than 50 characters"]
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please fill a valid email address"]
},
    password:{
        type:String,
        required:true,
        minLength:[8,"Password must be at least 6 characters"],
         Selection:false
    },
    avatar:{
        type:String,
        default:'deafult-avatar.png'
    },
    role:{
        type:String,
        enum:['user','admin','teacher'],
        default:'user'
    },
    bio:{
        type:String,
        maxLength:[500,"Bio cannot be more than 500 characters"]
    },
    enrolledCourses:[{
        course:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Course'
        },enrolledAt:{
            type:Date,
            default:Date.now
        }

    
    }],
    createCourses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'

    }],
    resertPasswordToken:String,
    resetPasswordExpire:Date,
    lastActive:{
        type:Date,
        default:Date.now

    }
},{
    timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});
userschema.pre('save',async function(next){
    if(!this.isModified('password')){
        next();
    }
   
    this.password=await bcrypt.hash(this.password,12);
    next();
});

userschema.methods.comparePassword=async function(enteredPassword){
     return await bcrypt.compare(enteredPassword,this.password);
}
// token for reset password
userschema.methods.getResetPasswordToken=function(){
    const resetToken=crypto.randomBytes(20).toString('hex');
    this.resertPasswordToken=crypto.createHash('sha256').update(resetToken).digest('hex');
    this.resetPasswordExpire=Date.now()+30*60*1000;
    return resetToken;
}

userschema.methods.updatelastActive=function(){
    this.lastActive=Date.now();
    return this.lastActive({validateBeforeSave:false});
}


//virtula field for total enrolled courses
userschema.virtual('totalEnrolledCourses').get(function(){
    return this.enrolledCourses.length;
});

export const user=mongoose.model('User',userschema)