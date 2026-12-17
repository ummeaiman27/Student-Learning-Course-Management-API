
import dotenv from "dotenv";
dotenv.config();
// console.log("Mongo URI loaded:", Boolean(process.env.MONGODB_URI));

import app from "./app.js";
import connectDB from "./config/db.js";
import { errorHandler } from "./middlewares/error.middleware.js";

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
