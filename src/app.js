require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const articleRoutes = require("./articles/article.routes");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/articles", articleRoutes);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();
