import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch data using Axios
  useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchData();
}, []);

  // Filter (query)
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Product List (Axios)</h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />

      {/* Products */}
      <div>
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{product.title}</h3>
            <img src={product.image} width="100" />
            <p>💲 {product.price}</p>
            <p>{product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;