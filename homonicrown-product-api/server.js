const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Temporary in-memory product list
let products = [
  { id: 1, name: "Classic Handbag", category: "Bags", price: 15000, description: "An everyday handbag" },
  { id: 2, name: "Corporate Gift Box", category: "Corporate Gifts", price: 25000, description: "A gift box for business gifting" }
];

let nextId = 3;

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Homonicrown Business Ventures Product API" });
});

// CREATE a product
app.post("/products", (req, res) => {
  const { name, category, price, description } = req.body;

  if (!name || !category || price === undefined) {
    return res.status(400).json({ message: "Please provide name, category and price." });
  }

  const newProduct = {
    id: nextId,
    name,
    category,
    price: Number(price),
    description: description || ""
  };

  products.push(newProduct);
  nextId++;

  res.status(201).json({ message: "Product created successfully", product: newProduct });
});

// GET all products
app.get("/products", (req, res) => {
  res.json({ message: "Products retrieved successfully", products });
});

// GET one product by ID
app.get("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Product retrieved successfully", product });
});

// UPDATE a product
app.put("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, category, price, description } = req.body;

  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (price !== undefined) product.price = Number(price);
  if (description !== undefined) product.description = description;

  res.json({ message: "Product updated successfully", product });
});

// DELETE a product
app.delete("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];
  res.json({ message: "Product deleted successfully", product: deletedProduct });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Homonicrown Product API is running on http://localhost:${PORT}`);
});
