import React, { useEffect } from 'react'
import { getData } from '../Context/DataContext';

const Category = () => {
    const {data, fetchAllProducts,categoryOnlyData} = getData();
  return (
 <div className="bg-[#101829]">
  <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-4 py-7 px-4">
    {categoryOnlyData?.map((item, index) => (
      <div key={index}>
        <button className=" uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer">
          {item}
        </button>
      </div>
    ))}
  </div>
</div>

  )
}

export default Category