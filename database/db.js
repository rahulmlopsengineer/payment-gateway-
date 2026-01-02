import mongoose from 'mongoose';
const RETRY_LIMIT = 5;
const RETRY_DELAY = 2000; // in milliseconds



class mongooseDB{
 constructor(){
this.retryCount=0;
this.isconnected=false;

mongoose.set("strictQuery,true");

mongoose.connection.on("connect",()=>{
    console.log("mongoose is connected")
    this.isconnected=true;
})
mongoose.connection.on("error",()=>{
    console.log("mongoose connection Error")
    this.isconnected=false;
})
mongoose.connection.on("disconnected",()=>{
    console.log("mongoose DISCONNECTED")
     handleDisconnect()
});

process.on('SIGTERM',this.handleAPPTermination.bind(this))
}

async connect(){

try {
    
    if(!process.env.MONGOOSE_URL ){
      throw error("error URl is not difined ") 
    }
    const connectionOption={
        userNewUrlParser:true,
        useUnifiedTopology:true,
        maxPoolsize:10,
        serverSelectionTimeoutMS:5000,
        socketTimeoutMS:45000,
        family:4
    
    };
    if(process.env.NODE_ENV){
        mongoose.set('debug',true)
    }
    
    await mongoose.connect(process.env.MONGOOSE_URL,connectionOption)
    this.retryCount=0;
    
} catch (error) {
    console.log(retrying,error.message)
    return this.handleDisconnect()
    
}
}
async handleDisconnect(){
   try {
     if(this.retryCount<RETRY_LIMIT){
         this.retryCount++;
         console.log(`Retrying connection....attemp${this.retryCount}of${RETRY_LIMIT}`)
         await new Promise(reslove=> setTimeout(() => {
             reslove
         }, RETRY_DELAY))
     }return this.connect()
   } catch (error) {
    console.error(error.message)
    await this.handleDisconnect()
    processexit(1)
    
   }

}
async handleAPPTermination(){
try {
    await mongoose.connection.close()
    console.log("mongooseDB connectin closed through app termination")
} catch (error) {
    console.error("error during database disconnection",error)
    process.exit(1)
    
}
getConnectionStaus()
{
    return{
        isconnected:this.isconnected,
        readystate:mongoose.connection.readyState,
        host:mongoose.connection.host,
        name:mongoose.connection.name,

    }
}


}


}

//create a singleton instance
const dbconnection=new mongooseDB()

export default dbconnection.connect.blind(dbconnection);
export const getDBstaus=dbconnection.getConnectionStaus.blind(dbconnection)
