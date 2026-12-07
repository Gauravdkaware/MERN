import axios from "axios";
const axiosInstance = axios.create({
  baseURL: "https://6b1656284dc1db2e1e1747e2.mockapi.io/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
