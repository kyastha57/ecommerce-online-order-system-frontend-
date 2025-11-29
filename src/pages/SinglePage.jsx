import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import loading from "../assets/loading4.webm";
import Breadcrums from "../components/Breadcrums";
import Category from "../components/Category";

const SinglePage = () => {
  const params = useParams();
  const [singleProduct, setSingleProduct] = useState();
  const getSingleProduct = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.in/api/products/${params.id}`
      );
      const product = res.data.product;
      setSingleProduct(product);
      console.log(product);
    } catch (error) {
      console.log("error while fetching single product", error);
    }
  };
  useEffect(() => {
    getSingleProduct();
  }, []);

  return (
    <>
      {singleProduct ? (
        <div className="px-4 pb-4 md:px-0">
  <Breadcrums title={singleProduct.title} />
<div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
  {/* Left column (Product Image) */}
  <div className="w-full">
    <img
      src={singleProduct.image}
      alt={singleProduct.title}
      className="rounded-2xl w-full h-[400px] object-contain"
    />
  </div>

  {/* Right column (Product Details) */}
  <div className="w-full flex flex-col justify-center">
    <h1 className="text-2xl md:text-3xl font-bold text-gray-500">
      {singleProduct.title}
    </h1>
    <p className="text-gray-700 mb-4">
      {singleProduct.description?.toUpperCase()}
      {singleProduct.category && ` / ${singleProduct.category.toUpperCase()}`}
      {singleProduct.model && ` / ${singleProduct.model}`}
    </p>
    <span className="text-xl font-semibold text-red-500">
      ${singleProduct.price}
    </span>
    <button className="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg shadow-md">
      Add to Cart
    </button>
  </div>
</div>

  
</div>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <video muted autoPlay loop>
            <source src={loading} type="video/webm" />
          </video>
        </div>
      )}
    </>
  );
};

export default SinglePage;
