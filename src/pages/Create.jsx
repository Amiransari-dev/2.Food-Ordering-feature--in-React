import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();
  const {data ,setdata} = useContext(recipecontext)
  const { register, handleSubmit ,reset} = useForm();

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();
    
    const copydata = [...data]
    copydata.push(recipe)
    setdata(copydata)     
    // setdata([...data, recipe])        //tino line ko ek line me likhane ka tarike niche wala line me hai
    localStorage.setItem("recipes", JSON.stringify(copydata))
    toast.success("New recipe Created")
    reset();
    navigate("/recipes")
  };

  return (
    <form onSubmit={handleSubmit(SubmitHandler)}
    className=" mt-[-28px]  ">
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
        className="block border-b outline-0 p-2"
        {...register("description")}
        placeholder="// start description from here"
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
        className="bg-gray-800 block border-b outline-0 p-2"
        {...register("category")}
      >
        <option value="beakfast">Beakfast</option>
        <option value="lunch">Lunch</option>
        <option value="supper">Supper</option>
        <option value="dinner">Dinner</option>
      </select>

      <button className="mt-5 block bg-amber-950 px-4 py-2 rounded font-mono">
        Save Recipe
      </button>
    </form>
  );
};

export default Create;
