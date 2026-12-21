const categories = ["Electronics", "Clothes", "Jewellery", "Home"];

const getAllCategories = (req, res) => {
  try {
    res.status(200).send({ categories: categories });
  } catch (error) {
    res.status(500).send({ msg: "Server Error" });
  }
};

module.exports = { getAllCategories };
