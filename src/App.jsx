import { useState } from "react";

function App() {
  const [product, setProduct] = useState("");
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("");

  function addProduct() {
    setProducts([...products, product]);
    setProduct("");
  }

  function deleteProduct(index) {
    setProducts(products.filter((p, i) => i !== index));
  }

  return (
    <div>
      <h1>Product Manager</h1>

      <input
        type="text"
        placeholder="Enter Product"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <button onClick={addProduct}>Add</button>

      <br /><br />

      <input
        type="text"
        placeholder="Filter Product"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {products
        .filter((p) =>
          p.toLowerCase().includes(filter.toLowerCase())
        )
        .map((p, index) => (
          <p key={index}>
            {p}
            <button onClick={() => deleteProduct(index)}>
              Delete
            </button>
          </p>
        ))}
    </div>
  );
}

export default App;