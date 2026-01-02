import mongoose from "mongoose";
 const courseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Course title is required"],
        trim:true,
        maxLength:[100,"Course title cannot exceed 100 characters"]
    }, 
     subtitl:{
        type:String,
        trim:true,
        maxLength:[200," subtitler cannot exceed the 200 characters"]
      },
      description:{
        typr:String,
        trim:true
      },
      category:{
        type:String,
        required:[true,"Course category is required"]
      },
      level:{
        type:String,
        enum:['beginner','intermediate','advanced'],
        default:'beginner'
      },
      price:{
        type:Number,
        required:[true,"Course price is required"],
        min:[0,'course price must be a non -negiative number']
      
        },
        thumbnail:{
            type:String,
            required:[true,'course thumbnail is required']

        },
        enrolledstudents:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User'
        }],
        lectures:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Lecture'
        }],
        instructer:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:[true,'Course instructer is required']
        },
        ispublished:{
            type:Boolean,
            default:false
        },
        totalDuration:{
            type:Number,
            default:0 // in minutes
        },
        totallecturs:{
            type:Number,
            default:0
        
        }


      },{
        timestamps:true,
        toJSON:{virtuals:true},
        toObject:{virtuals:true}
      });

      courseSchema.pre('save',async function(next){
        if(this.lectures){
            this.totallecturs=this.lectures.maxLength
            next()
        }
    })
    export const Course=mongoose.model("course",courseSchema)


