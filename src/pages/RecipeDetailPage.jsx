import { useParams } from "react-router-dom";
import recipes from "../recipes";
import BackgroundImage from "../components/BackgroundImage";

const RecipeDetailPage = () => {
    const { recipeId } = useParams();
    const recipe = recipes.find(recipe => recipe.id === Number(recipeId));
    
        
    return (
        <div>
            <BackgroundImage imageUrl="/images/table.jpg">
            <h1>{recipe.name}</h1>
            <h2>Ингредиенты:</h2>
            <ul>
                {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <h2>Инструкция по приготовлению:</h2>
            <p>{recipe.instructions}</p>
            </BackgroundImage>
        </div>
    );
};
export default RecipeDetailPage;