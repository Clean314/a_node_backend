const express = require('express');
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth")
const userRoutes = require("./routes/users")

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("연결 성공"))
.catch(err => console.log("실패 " + err));

app.listen(5000);