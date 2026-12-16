import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.routes.js";
import userRoutes from "./routes/user.routes.js";
import orderRoutes from "./routes/order.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8001;

app.get("/", (req, res) => {
    res.json({ message: "Hello from the server!" });
});

app.use(express.json());
app.use("/product", productRoutes);
app.use("/user", userRoutes);
app.use("/order", orderRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
})