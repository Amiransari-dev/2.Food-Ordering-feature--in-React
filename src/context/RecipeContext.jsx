  import { createContext, useEffect, useState } from "react"

  export const  recipecontext = createContext(null);


    const RecipeContext = (props)=> {
      const [data, setdata] = useState([])

      useEffect(()=>{
        setdata(JSON.parse(localStorage.getItem("recipes")) || [])
      },[])
    
    
    return (
      <recipecontext.Provider value={{ data, setdata }}>
        {props.children}
        <h1>hello</h1>
      </recipecontext.Provider>
    )
  }

  export default RecipeContext




  // {
  //         id:101,
  //         title:'Classic margherita Pizza',
  //         ingredients:[
  //           'Pizza',
  //           'Tomao Souse',
  //           'Olive Oil'
  //         ],
  //         instruction:[
  //           'preheat the oven to 475°F'
  //         ],
  //         image:"https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=710&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //         chef: "bhola",
  //         category:"dinner",
  //         description : "Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza, Roll Out The Pizza,   "
  //       }