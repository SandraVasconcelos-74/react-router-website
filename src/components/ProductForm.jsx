import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";

const ProductForm = ({ onAddProduct }) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !price) {
  return;
}
    const newProduct = {
      id: Date.now(),
      title,
      price,
      description: "Produto adicionado manualmente",
      image: "https://via.placeholder.com/150"
    };

    onAddProduct(newProduct);

    setTitle("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-column gap-3">
      <h2>Adicionar Produto</h2>

      <InputText
        placeholder="Nome do produto"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <InputNumber
        placeholder="Preço"
        value={price}
        onValueChange={(e) => setPrice(e.value)}
        mode="currency"
        currency="USD"
      />

      <Button
        type="submit"
        label="Adicionar"
        icon="pi pi-plus"
        className="w-full"
      />

    </form>
  );
};

export default ProductForm;
