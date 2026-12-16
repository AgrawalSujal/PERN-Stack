import { prisma } from "../config/db.js";

export const createProduct = async (req, res) => {
    try {
        const { name, price } = req.body;
        if (!name || price === undefined) {
            return res.status(400).json({ message: "Name and Price are required" });
        }

        const product = await prisma.product.create({
            data: {
                name,
                price: Number(price)
            }
        });
        return res.status(201).json({ message: "Product created successfully", product });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to create product", error: err.message });
    }

}

export const getAllProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany();
        if (!products || products.length === 0) {
            return res.status(404).json({ message: "No products found" });
        }
        return res.status(200).json({ message: "Products fetched successfully", products });
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Failed to fetch products", error: err.message });
    }
}

export const getProductById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id < 1) {
            return res.status(400).json({ message: "Product ID must be a positive integer" });
        }

        const product = await prisma.product.findUnique({
            where: { id }
        })
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        return res.status(200).json({ message: "Product fetched successfully", product });
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Failed to fetch product", error: err.message });
    }
}

export const updateProductById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, price } = req.body;

        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: {
                name,
                price: price === undefined ? undefined : Number(price)
            }
        });

        return res.status(200).json({ message: "Product updated successfully", product });
    } catch (err) {
        if (err.code === 'P2025') {
            return res.status(404).json({ message: "Product not found" });
        }
        console.log(err.message);
        return res.status(500).json({ message: "Failed to update product", error: err.message });
    }
}

export const deleteProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.delete({
            where: { id: Number(id) }
        })

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({ message: "Product deleted successfully", product });
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Failed to delete product", error: err.message });
    }

}

export const filterProduct = async (req, res) => {
    try {
        const price = Number(req.query.price);
        const name = req.query.name || "";
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        if (req.query.price === undefined || !Number.isFinite(price)) {
            return res.status(400).json({ message: "A valid price is required" });
        }

        const products = await prisma.product.findMany({
            where: {
                price: {
                    gte: price
                },
                name: {
                    contains: name,
                    mode: "insensitive"
                }
            },
            orderBy: {
                price: "asc"
            },
            skip: (page - 1) * limit,
            take: limit
        })
        return res.status(200).json({ message: "Products fetched successfully", products });
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Failed to filter product", error: err.message });
    }
}

export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Category name is required" });
        }
        const category = await prisma.category.create({
            data: {
                name: name
            }
        })
        return res.status(201).json({
            message: "Category created successfully",
            category
        })
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Failed to create category", error: err.message });
    }
}

export const updateProductCategory = async (req, res) => {
    try {
        const { productId, categoryId } = req.body;
        if (!productId || !categoryId) {
            return res.status(400).json({ message: "Product ID and Category ID are required" });
        }

        const product = await prisma.product.update({
            where: {
                id: Number(productId)
            },
            data: {
                categories: {
                    connect: categoryId.map((id) => ({
                        id: Number(id)
                    }))
                }
            },
            include: {
                categories: true
            }
        })

        return res.status(200).json({ message: "Product category updated successfully", product });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to update product category", error: error.message });
    }
}

export const getProductStats = async (req, res) => {
    try {
        const productByStats = await prisma.product.aggregate({
            _count: {
                id: true
            },
            _avg: {
                price: true
            },
            _min: {
                price: true
            },
            _max: {
                price: true
            },
            _sum: {
                price: true
            }
        })
        return res.status(200).json({ message: "Product stats fetched successfully", productByStats });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to get product stats", error: error.message });
    }
}

export const groupProductsByPrice = async (req, res) => {
    try {
        const productsGroupedByPrice = await prisma.product.groupBy({
            by: ['price'],
            _count: {
                id: true
            },
            orderBy: {
                price: 'asc'
            }
        })
        return res.status(200).json({
            message: "Products grouped by price fetched successfully", productsGroupedByPrice
        })
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to group products by price", error: error.message });
    }
}

export const searchProducts = async (req, res) => {
    try {
        const { name } = req.query;
        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Product name is required for search" });
        }
        const products = await prisma.product.findMany({
            where: {
                name: {
                    contains: name.trim(),
                    mode: "insensitive"
                }
            }
        })
        return res.status(200).json({ message: "Products fetched successfully", products });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Failed to search products", error: error.message });
    }
}