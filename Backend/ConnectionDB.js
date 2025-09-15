import mongoose from "mongoose";

async function ConnectionDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/notesApp");
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Error while connecting to database", error);
  }
}

export default ConnectionDB;
