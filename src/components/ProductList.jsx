import React, { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "./ProductCard";
import ProductForm from "./ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar produtos:", error);
      });
  }, []);

  const handleAddProduct = (newProduct) => {
    setProducts((prevProducts) => [newProduct, ...prevProducts]);
  };

  return (
    <div className="p-4">
      <div className="grid">
        <div className="col-12 md:col-4">
          <ProductForm onAddProduct={handleAddProduct} />
        </div>

        <div className="col-12 md:col-8">
          <div className="grid">
            {products.map((product) => (
              <div
                key={product.id}
                className="col-12 sm:col-6 lg:col-4 flex align-items-stretch"
                            >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductList;



