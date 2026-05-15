const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// IMPORT ROUTES
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");


// ROUTES
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);


// SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});