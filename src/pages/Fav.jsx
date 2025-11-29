import RecipeCard from '../components/RecipeCard'

const Fav = () => {
  const favourite = JSON.parse(localStorage.getItem("fav") || "[]")

const renderrecipe = favourite.map((recipe)=>(
  <RecipeCard key={recipe.id} recipe={recipe} />
))
  return (
    <div className='flex flex-wrap'>{favourite.length > 0 ? renderrecipe :"NO favourite Found"}</div>
  )
}

export default Fav