import React from "react";

export default function ProductCards() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$129.99",
      inStock: true,
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: "$89.99",
      inStock: false,
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "$199.99",
      inStock: true,
    },
  ];

  return (
    <div className="container">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <div className="image-box">
            <div className="image-placeholder"></div>
          </div>

          <h3>{product.name}</h3>
          <p className="price">{product.price}</p>

          <span
            className={`status ${
              product.inStock ? "in-stock" : "out-stock"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      ))}

      {/* CSS */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: #f4f7fb;
        }

        .container {
          display: flex;
          gap: 24px;
          padding: 30px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .card {
          background: white;
          width: 260px;
          border-radius: 18px;
          padding: 18px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        .image-box {
          background: #f1f5f9;
          height: 160px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .image-placeholder {
          width: 80px;
          height: 80px;
          background: linear-gradient(145deg, #dfe6eb, #cfd8de);
          border-radius: 12px;
        }

        h3 {
          margin: 0 0 8px;
          font-size: 1.1rem;
        }

        .price {
          font-weight: bold;
          font-size: 1.2rem;
          margin-bottom: 12px;
        }

        .status {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          display: inline-block;
        }

        .in-stock {
          background: #e9f9ee;
          color: #1e8e3e;
        }

        .out-stock {
          background: #fdecec;
          color: #d93025;
        }
      `}</style>
    </div>
  );
}
