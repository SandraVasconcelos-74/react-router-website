import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";

const ProductCard = ({ product }) => {
  return (
    <Card className="w-full h-full flex flex-column">

      {/* IMAGEM */}
        <div
          className="flex justify-content-center align-items-center overflow-hidden"
          style={{ height: "220px" }}
        >
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxHeight: "180px",
            maxWidth: "100%",
            objectFit: "contain"
          }}
        />
      </div>

      {/* CONTEÚDO FLEX */}
      <div className="flex flex-column flex-1 px-2">

        {/* TÍTULO */}
        <h3
          className="text-lg font-semibold mt-3"
          style={{
            height: "48px",
            overflow: "hidden"
          }}
        >
          {product.title}
        </h3>

        {/* DESCRIÇÃO */}
        <p
          className="text-sm text-color-secondary"
          style={{
            height: "60px",
            overflow: "hidden"
          }}
        >
          {product.description}
        </p>

        {/* PREÇO */}
        <h4 className="mt-2">$ {product.price}</h4>

        {/* BOTÃO FIXO NO FINAL */}
        <div className="mt-auto pt-3">
          <Button
            label="Comprar"
            icon="pi pi-shopping-cart"
            iconPos="left"
            className="w-full justify-content-center"
          />
        </div>

      </div>
    </Card>
  );
};

export default ProductCard;

