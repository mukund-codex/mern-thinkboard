import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import rateLimiter from "./middleware/ratelimiter.js";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware

app.use(
    cors(
        {
            origin: "http://localhost:5173", // Adjust this to your frontend's origin
        }
    )
);
app.use(express.json()); // this middlware will parse JSON bodies: req, res
app.use(rateLimiter); // apply rate limiting middleware

//Our simple middlware
// app.use((req, res, next) => {
//     console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);
//     next();
// });

// routes
app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log('Server started on PORT:', PORT);
    });
});