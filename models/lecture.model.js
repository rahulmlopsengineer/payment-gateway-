import mongoose from "mongoose";
const lecturesschema  = new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        required:[true,'lecture title required '],
        maxlength:[100,"lecture title cannot exceed 100 charaters"]
    },
    description:{
        type:String,
        trim:true,
        maxlenght:[500,"description cannot exceed 500 charactes"]
    },
    videoURL:{
        type:String,
        required:[true,"video URL required"],

    },
    duration:{
        type:Number,
        default:0,

    },
    publicId:{
        type:String,
        required:[true,"public ID is required for video management"]
    },
    ispreview:
    {
        type:Boolean,
        default:false
    },
    order:{
        type:Number,
        required:[true,'lecture order is required ']
    }
},{
    timestamps:true,
    toJSON:{vitural:true},
    toobject:{virtuals:true}
})




export const Lecture =mongoose.model("lectures",lecturesschema)