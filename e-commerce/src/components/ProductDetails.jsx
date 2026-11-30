import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductDetails } from "../api/productAPI";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProductDetails = async () => {
    try {
      const data = await getProductDetails(id);
      setProduct(data);
    } catch (error) {
      toast.error("Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  if (loading) {
    return <div className="container mt-5">Loading...</div>;
  }

  if (!product) {
    return <div className="container mt-5">Product not found.</div>;
  }

  return (
    <div className="container mt-5">
      <button
        className="btn btn-secondary mb-4"
        onClick={() => navigate("/dashboard/products")}
      >
        ← Back to Products
      </button>

      <div className="card shadow-sm p-4">
        <div className="row g-4">
          <div className="col-md-5 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />
          </div>

          <div className="col-md-7">
            <h3>{product.title}</h3>

            <p className="text-muted">{product.category}</p>

            <h4 className="text-primary">${product.price}</h4>

            <p>
              ★ {product.rating?.rate} ({product.rating?.count} reviews)
            </p>

            <hr />

            <h5>Description</h5>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
