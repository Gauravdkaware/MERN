const categories = ["Electronics", "Clothes", "Jewellery", "Home"];
const products = [];

const addProduct = (req, res) => {
  try {
    const { title, price, category, quantity } = req.body;
    if (!title || !price || !category || !quantity) {
      res.status(400).send({ msg: "Enter valid data", success: false });
    }
    correctCat = categories.includes(category);
    if (!correctCat) {
      res.status(400).send({ msg: "Select correct category", success: false });
    }
    const newProduct = {
      id: Date.now(),
      title: title,
      price: price,
      category: category,
      quantity: quantity,
    };
    products.push(newProduct);
    res.status(200).send({ msg: "Product added successfully", success: true });
  } catch (error) {
    res.status(500).send({ msg: "Server Error", success: false });
  }
};

const getAllProducts = (req, res) => {
  try {
    if (products.length > 0) {
      res.status(200).send({ products: products, success: true });
    } else {
      res.status(200).send({ msg: "No products to show", success: false });
    }
  } catch (error) {
    res.status(500).send({ msg: "Server Error", success: false });
  }
};

const editProduct = (req, res) => {};

const deleteProduct = (req, res) => {
  const { id } = req.params;
  const index = products.findIndex((prod) => prod.id == id);
  if (index === -1) {
    res.status(404).send({ msg: "Product not found", success: false });
  } else {
    products.slice(index, 1);
    res
      .status(200)
      .send({ msg: "Product deleted successfully", success: true });
  }
};

module.exports = { addProduct, getAllProducts, editProduct, deleteProduct };
