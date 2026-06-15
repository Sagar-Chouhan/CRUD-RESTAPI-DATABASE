const express = require("express");
const cors = require("cors");
const authroutes = require("./Routes/AuthRoutes.js");
const connectDb = require("./config/db.js")


require("dotenv").config();
const app = express();

connectDb();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authroutes);

app.get("/", (req, res) => {
    res.send("Home Page !");
});
app.listen(process.env.PORT, () => {
    console.log(`Server Running On Port ${process.env.PORT}`);
});



