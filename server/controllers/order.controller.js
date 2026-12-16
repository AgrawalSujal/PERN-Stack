import { prisma } from "../config/db.js";

export const createOrder = async (req, res) => {
    try {
        const { total, userId } = req.body;
        if (!total || !userId) {
            return res.status(400).json({ message: "Total and userId are required" });
        }
        const order = await prisma.order.create({
            data: {
                total: total,
                user: {
                    connect: { id: userId }
                }
            }
        })
        res.status(201).json({ message: "Order created successfully", order });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to create order", error: error.message });
    }
}