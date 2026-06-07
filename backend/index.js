const express = require("express");
const cors = require("cors");

const app = express();

const connectDB = require("./config/database");
const userRoutes = require("./routes/user");

require("dotenv").config();

app.use(cors());
app.use(express.json());

app.use("/api/v1/user", userRoutes);

app.get("/", (req, res) => {
  res.send("Home Route");
});

connectDB();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});