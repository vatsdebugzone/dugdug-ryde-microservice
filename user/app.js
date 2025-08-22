const env = require("dotenv");
env.config();



const express = require("express");
const app = express();
app.use(express.json());

const connect = require("./db/db");
connect();

const userRoutes = require("./route/user.route");
app.use("/", userRoutes);

const cookieParser = require("cookie-parser");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

module.exports = app;
