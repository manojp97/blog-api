// server.js
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import dotenv from "dotenv";

dotenv.config(); 

connectDB();

app.listen(5000, () => {
  console.log("Server running");
});