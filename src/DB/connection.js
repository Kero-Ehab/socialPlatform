import mongoose from "mongoose";


const connectDB = async() =>{


    // await mongoose.connect(process.env.CONNECTION_URL)
    //     .then(()=> console.log("DB connected successfully!"))
    //     .catch((err) => console.log(err.message))

    try {
    await mongoose.connect(process.env.CONNECTION_URL, {
    
      serverSelectionTimeoutMS: 5000, // يوقف بسرعة بدل ما يستنى 10 ثواني
    });
    console.log("✅ DB connected successfully!");
    } catch (err) {
    console.error("❌ DB connection error:", err.message);
    process.exit(1); // يوقف البرنامج لو مفيش DB
    }


}


export default connectDB;
