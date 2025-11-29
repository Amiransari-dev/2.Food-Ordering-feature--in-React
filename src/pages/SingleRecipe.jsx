import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const {data ,setdata} = useContext(recipecontext);
  const navigate = useNavigate()
  const params = useParams();
  const recipe = data.find((recipe)=>params.id == recipe.id);
  const { register, handleSubmit } = useForm({
    defaultValues :{
      title : recipe?.title,
      chef : recipe?.chef,
      image : recipe?.image,
      instruction : recipe?.instruction,
      description : recipe?.description
  }});



  
  const UpdateHandler = (recipe) => {
    const index = data.findIndex((recipe)=> params.id == recipe.id);
    const copydata = [...data];
    copydata[index] = {...copydata[index], ...recipe};
    setdata(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata))
    toast.success("recipe Updated");
    

    // setTimeout(() => {
    //   navigate("/recipes")
    // }, 3000);?
  };

  
  
  const DeleteHandler = ()=>{
    const filterdata = data.filter((r)=>r.id != params.id)
    setdata(filterdata)
    localStorage.setItem("recipes", JSON.stringify(filterdata))
    toast.success("Recipe Deleted")
    navigate("/recipes")
  }

      
      const [favourite, setfavourite] = useState(JSON.parse(localStorage.getItem("fav")) || []
    );

      const FavHandler= ()=>{
        let copyfav = [...favourite]
        copyfav.push(recipe)
        setfavourite(copyfav)
        // favourite.push(recipe)
        localStorage.setItem("fav", JSON.stringify(copyfav))
      };

      const UnFavHandler= ()=>{
        const filterfav = favourite.filter((f)=> f.id != recipe?.id);
        setfavourite(filterfav)
        localStorage.setItem("fav", JSON.stringify(filterfav));
      };


      //  useEffect(()=>{
      //   console.log("SingleRecipe.jsx mounted");
        
      //   return()=>{
      //     console.log("SingleRecipe.jsx.unmount");
      //   }
        
      // } ,[favourite])  

  return recipe ? (
  <div className="w-full flex gap-5">

    <div className="relative left w-1/2 p-10">
    {favourite.find((f)=> f.id === recipe?.id) ? (<i  
      onClick={UnFavHandler}
       className="right-[10%]  absolute text-3xl text-red-400 ri-heart-fill">
       </i>):(<i 
       onClick={FavHandler} 
       className="right-[10%] absolute text-3xl text-red-400 ri-heart-line"
       ></i> )
 }
    
    

      <h1 className="text-3xl font-black">{recipe.title}</h1>
      <img
      className="h-[25vh] w-[18vw] object-cover rounded" 
      src={recipe.image} alt="" />
      <h1>{recipe.chef}</h1>
      <p>{recipe.description}</p>
    </div>


     <form onSubmit={handleSubmit(UpdateHandler)} className="bg-gray-700 rounded-2xl flex flex-col justify-center  w-1/3 p-2 mt-[-28px]" >
      <input
        className=" block border-b outline-0 p-2 "
        {...register("image")}
        type="url"
        placeholder="enter image URL"
      />

      <small className="text-red-400 mb-2">
        this is how the error is shown
      </small>

      <input
        className=" block border-b outline-0 p-2 mb-2 "
        {...register("title")}
        type="text"
        placeholder="Recipe Title"
      />

      <input
        className=" block border-b outline-0 p-2 mb-2 "
        {...register("chef")}
        type="text"
        placeholder="chef Title"
      />

      <textarea
        className="block border-b outline-0 p-2 overflow-hidden"
        {...register("description")}
        placeholder="// start from here"
      ></textarea>

      <textarea
        className="block border-b outline-0 p-2"
        {...register("ingredients")}
        placeholder="// write ingredients seperated by commas"
      ></textarea>

      <textarea
        className="block border-b outline-0 p-2"
        {...register("instruction")}
        placeholder="// write instruction seperated by commas"
      ></textarea>

      <select
        className="block border-b outline-0 p-2 bg-gray-700"
        {...register("category")}
      >
        
        <option value="beakfast">Beakfast</option>
        <option value="lunch">Lunch</option>
        <option value="supper">Supper</option>
        <option value="dinner">Dinner</option>
      </select>

      <button  className="mt-3 block bg-blue-500 px-4 py-2 rounded font-mono">
        Update Recipe
      </button>
      <button onClick={DeleteHandler} className="mt-3 block bg-amber-950 px-4 py-2 rounded font-mono">
        Delete Recipe  
      </button>
      
    </form>
  </div>
) :( "loading...")

}

export default SingleRecipe