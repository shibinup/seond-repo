import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.mongodb_url);

    console.log("Database connected successfully");

  } catch (error) {
    console.log("DB Connection Error:", error.message);
  }
};

export default connectDb;