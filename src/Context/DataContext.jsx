import axios from 'axios';
import React, { createContext } from 'react';
import { useState } from 'react'
import { useContext } from 'react';


export const DataContext = createContext(null);


export const DataProvider = ({ children }) => {
    const [data, setData] = useState()
    // fetching all the data from the api and setting it to the data state
    const fetchAllProducts = async () => {
        try {
            const response = await axios.get('https://fakestoreapi.in/api/products?limit=150');
            console.log(response.data);
            const productsData = response.data.products
            setData(productsData);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
     const getUnqiueCategory = (data, property) => {
        let newVAl = data?.map((curElem)=>{
            return curElem[property]    
        })
         newVAl = ["All",...new Set(newVAl)];
        return newVAl;
    }
    const categoryOnlyData = getUnqiueCategory(data, "category");
    const brandOnlyData = getUnqiueCategory(data, "brand");
  return <DataContext.Provider value={{ data, setData, fetchAllProducts, categoryOnlyData, brandOnlyData }}>
        {children}
    </DataContext.Provider>
}

export const getData= () => useContext(DataContext);