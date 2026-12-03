import { useEffect, useState, useContext } from "react";
import { getProducts } from "../api/productAPI";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaShoppingCart, FaArrowRight } from "react-icons/fa";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const productsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  async function fetchData() {
    const data = await getProducts();
    setProducts(data);
  }
  useEffect(() => {
    fetchData();
  }, []);

  // Unique dropdown values
  const categories = [
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  // Apply filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = !category || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Pagination
  const numOfPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  const navigate = useNavigate();

  const handleViewDetails = (id) => {
    navigate(`/products/${id}`);
  };

  const { state, dispatch } = useContext(CartContext);
  const handleAddToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  return (
    <div className="container mt-3">
      {/* Search and Category Filter */}
      <div className="row mb-3">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Cards */}
      <div className="row g-4">
        {currentProducts.map((product) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
            <div className="card h-100 shadow-sm">
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  className="card-img-top product-image"
                  alt={product.title}
                />
              </div>

              <div className="card-body d-flex flex-column">
                <h5 className="card-title product-title">{product.title}</h5>

                {/* <p className="card-text product-description">
                  {product.description}
                </p> */}

                <p className="text-muted small mb-2">{product.category}</p>

                <div className="mt-auto">
                  <h5 className="text-primary">${product.price}</h5>

                  <div className="small text-warning">
                    ★ {product.rating?.rate}{" "}
                    <span className="text-muted">
                      ({product.rating?.count} reviews)
                    </span>
                  </div>
                  <div className="d-flex gap-2 mt-2">
                    <button
                      className="btn btn-success btn-sm flex-fill rounded-pill"
                      onClick={() => handleAddToCart(product)}
                    >
                      <FaShoppingCart className="me-1" size={12} />
                      Add
                    </button>

                    <button
                      className="btn btn-outline-primary btn-sm flex-fill rounded-pill"
                      onClick={() => handleViewDetails(product.id)}
                    >
                      View Details
                      <FaArrowRight className="ms-1" size={11} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <nav className="mt-4">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>

          {Array.from({ length: numOfPages }, (_, index) => (
            <li
              key={index}
              className={`page-item ${
                currentPage === index + 1 ? "active" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            </li>
          ))}

          <li
            className={`page-item ${
              currentPage === numOfPages || numOfPages === 0 ? "disabled" : ""
            }`}
          >
            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === numOfPages || numOfPages === 0}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default ProductList;
