import { Navigate, Route, Routes } from "react-router-dom";

import Compare from "./pages/Compare.jsx";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Products from "./pages/Products.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />

      <Route
        path="/products/:productId"
        element={<ProductDetails />}
      />

      <Route path="/compare" element={<Compare />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;