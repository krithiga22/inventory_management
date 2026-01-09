const { Product } = require("../models");

// CREATE product
exports.createProduct = async (req, res) => {
  try {
    const { name, sku, price, stock, category, supplier, description } = req.body;

    const product = await Product.create({
      name,
      sku,
      price,
      stock,
      category,
      supplier,
      description,
      image: req.file ? req.file.filename : null,
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Product.update(req.body, { where: { id } });

    res.json({ message: "Product updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await Product.destroy({ where: { id } });

    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
