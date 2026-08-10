import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connect Successfull 😍");
  } catch (err) {
    console.log("Database Connection Failed" + err);
  }
};

export default connectDB;
