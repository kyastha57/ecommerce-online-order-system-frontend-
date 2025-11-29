import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
   const navigate = useNavigate();
  return (
    <div
      className="border relative border-gray-100 rounded-2xl cursor-pointer 
      hover:scale-105 hover:shadow-2xl transition-all p-3 h-max"
    >
      <img
        src={product.image}
        alt={product.title}
        className="bg-gray-100 aspect-square object-cover rounded-lg"
         onClick={()=>navigate(`/product/${product.id}`)}/>
      <h1 className="line-clamp-2 font-semibold mt-2">{product.title}</h1>
      <p className="my-1 text-lg text-gray-800 font-bold">${product.price}</p>
      <button
        className="bg-red-500 px-3 py-2 text-lg rounded-md text-white w-full cursor-pointer
        flex gap-2 items-center justify-center font-semibold hover:bg-red-600 transition"
      >
        <IoCartOutline className="w-6 h-6" /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
