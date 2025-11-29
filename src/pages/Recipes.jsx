import React, { useContext } from 'react'
import {  recipecontext } from "../context/RecipeContext";
import RecipeCard from '../components/RecipeCard';
const Recipes = () => {
const{data} = useContext(recipecontext)

const renderrecipe = data.map((recipe)=>(
  <RecipeCard key={recipe.id} recipe={recipe} />
))
  return (
    <div className='flex flex-wrap'>{data.length > 0 ? renderrecipe :"NO Recipe Found"}</div>
  )
}

export default Recipes