import { prisma } from "../config/db.js";

export const createUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: password,
                age: age
            }
        })
        return res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to create user", error: error.message });
    }
}

export const getUsersWithOrders = async (req, res) => {
    try {
        const usersWithOrders = await prisma.user.findMany({
            include: {
                orders: true
            }
        })
        return res.status(200).json({ message: "Users with orders fetched successfully", usersWithOrders });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to fetch users with orders", error: error.message });
    }
}

export const createProfile = async (req, res) => {
    try {
        const { bio, userId } = req.body;
        if (!bio || !userId) {
            return res.status(400).json({ message: "Bio and userId are required" });
        }

        const profile = await prisma.profile.create({
            data: {
                bio: bio,
                user: {
                    connect: { id: userId }
                }
            }
        })
        return res.status(201).json({ message: "Profile created successfully", profile });

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to create profile", error: error.message });
    }
}

export const getUsersWithProfiles = async (req, res) => {
    try {
        const usersWithProfiles = await prisma.user.findMany({
            include: {
                profile: true
            }
        })
        return res.status(200).json({ message: "Users with profiles fetched successfully", usersWithProfiles });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to fetch users with profiles", error: error.message });
    }
}