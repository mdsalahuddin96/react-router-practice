import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div>
      <div className="card w-96 bg-base-100 shadow-sm">
        <div className="card-body">
          <span className="badge badge-xs badge-warning">{product.tagType}</span>
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">{product.name}</h2>
            <span className="text-xl">${product.price}/{product.period}</span>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-xs">
            {product.features.map((feature,index)=><li key={index}>{feature}</li>)}
          </ul>
          <div className="mt-6">
            <button className="btn btn-primary btn-block">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
