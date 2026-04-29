import express from "express";
import dotenv from "dotenv";
import LoginRouter from "./routes/login.js";
import EspaciosRouter from "./routes/espacios.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
    res.send("Hola Mundo");
});

// montar router
app.use("/auth", LoginRouter);
app.use("/espacios", EspaciosRouter);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});