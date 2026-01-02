import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import ratelimit from 'express-rate-limit';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';
import cor from cors;
import cookieParser from cookie-parse
const app = express();
const PORT = process.env.PORT || 3000;


// Rate limiting middleware
const limiter = ratelimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
      status: 'error',
      message: 'Too many requests, please try again later.',
    },

});

//securty middleware
app.use(helmet());
app.use("/api", limiter);
app.use(mongoSanitize());
app.use(hpp());

//cors configuration
app.use(cor({

    origin:process.env.URL|| "http:localhost:5173",
    credentials:true,
     methods:["GET","POST","PUT","DELET","PATCH","HEAD"],
     allowedHeaders:[
        "content-Type",
        "Authorization",
        "X-Requested_With",
        "device-remeber-token",
        "Access-Control_Allow-Origin",
        "Origin",
        "Accept"

     ],

}))







// used for the log names
if(process.env.NODE_ENV !== 'production'){
  app.use(morgan('dev'));
}




// Middleware to parse JSON and URL-encoded data with increased size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser)

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status ||  500).json({
status: 'error',
message: err.message || 'Internal Server Error',
...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {})
  });

});



app.listeners(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});






app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});





dotenv.config();
console.log