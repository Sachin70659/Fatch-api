import React from "react";
import { useEffect, useState } from "react";
export const Api = () => {
  const [data,setdata]=useState([]);

  const getdata=async()=>{
   try{
const res=await fetch("https://affiliate-api.flipkart.net/affiliate/1.0/products.json");
const actualdata=await res.json();
setdata(actualdata);
   }
   catch(err)
   { console.log(err);

      }
  }
  useEffect(()=>{
    getdata();
  },[]);

  return (
<div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        🛒 Product List
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 w-full object-contain mb-4"
            />
            <h2 className="text-lg font-semibold text-gray-700 mb-2 line-clamp-2">
              {item.title}
            </h2>
            <p className="text-gray-500 text-sm line-clamp-3 mb-3">
              {item.description}
            </p>
            <p className="text-green-600 font-bold text-xl mb-3">
              ₹ {item.price}
            </p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
    )
  
};