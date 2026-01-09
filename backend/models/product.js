"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {}
  }

  Product.init(
    {
      name: DataTypes.STRING,
      sku: DataTypes.STRING,
      stock: DataTypes.INTEGER,        // changed from quantity → stock
      price: DataTypes.FLOAT,
      category: DataTypes.STRING,
      supplier: DataTypes.STRING,
      description: DataTypes.TEXT,
      image: DataTypes.STRING          // changed from imageUrl → image
    },
    {
      sequelize,
      modelName: "Product",
    }
  );

  return Product;
};
