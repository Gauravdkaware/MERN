import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeProvider";
import ProductList from "../components/ProductList";
import Navbar from "../components/NavBar";

const Dashboard = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`dashboard ${theme}`}>
      <Navbar />
      <div className="container-fluid dashboard-content">
        <ProductList />
      </div>
    </div>
  );
};

export default Dashboard;
