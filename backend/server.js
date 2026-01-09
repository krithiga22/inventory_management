require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // IMPORTANT

// DB connection
const { sequelize } = require("./models");
sequelize.authenticate()
  .then(() => console.log("Database connected"))
  .catch(err => console.log("DB error: " + err));

// Routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

const PORT = process.env.PORT ||5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
