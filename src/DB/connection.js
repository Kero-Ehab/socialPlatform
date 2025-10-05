import mongoose from "mongoose";


const connectDB = async() =>{

    await mongoose.connect(process.env.CONNECTION_URL)
        .then(()=> console.log("DB connected successfully!"))
        .catch((err) => console.log(err.message))

}


export default connectDB;
