// TOPICS
//1.api calling concept


import { useEffect } from "react";
import axios from "../utils/axios";

const Home = () => {
  const getproduct = async ()=>{
    try{
      // using fetch :-----------
      // const sterdata = await fetch ("https://fakestoreapi.com/products")
      // const jsondata = await sterdata.json()
      // console.log(jsondata);
      

      // using axios :--------------
      const response  = await axios.get("/products");
      console.log(response.data);
      
    } catch (error){
      console.log(error);
    }
  }
    useEffect(()=>{
      console.log("Home.jsx mounted");
      getproduct();

      return()=>{
        console.log("Home.jsx.unmount");
        
      }
      
    })


  return (
    <div>
      <h1>home</h1>
      <button onClick={getproduct}>Get Product</button>
    </div>
  )
}

export default Home