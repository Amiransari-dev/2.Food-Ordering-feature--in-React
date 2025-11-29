import { Link } from "react-router-dom";
const RecipeCard = (props) => {
    const {id,image,title,description,chef} = props.recipe;
  return (
    <Link
    to={`/recipes/detail/${id}`}
     className=" shadow-lg shadow-gray-950/50   duration-200 hover:scale-102 mr-5 mb-5 block w-[18vw] rounded overflow-hidden text-[18px] shadow-blue-400  ">
    <img className=" object-cover w-full h-[22vh]" src={image} alt="" />
    <h1 className=" px-2 mt-2 font-black ">{title}</h1>
    <small className=" px-2 text-fuchsia-600 ">{chef}</small>
    <p className=" px-2 pb-2 ">
        {description.slice(0,100)}...{""}
        <small className="text-blue-500">More</small>
    </p>
    
    </Link>
  )
}

export default RecipeCard