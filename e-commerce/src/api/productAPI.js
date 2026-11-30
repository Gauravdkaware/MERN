import axiosInstance from "./api";

export async function getProducts() {
  try {
    const res = await axiosInstance.get("/products");
    return res.data;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

export async function getProductDetails(id) {
  try {
    const res = await axiosInstance.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}
