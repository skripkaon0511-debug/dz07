import recipes from "../recipes"
import { Link } from "react-router-dom";
import BackgroundImage from "../components/BackgroundImage";

const RecipeListPage = () => {
    return (
        <div className="list-page">
            <BackgroundImage imageUrl="/images/book.png">
            <h1>Список рецептов</h1>
            <ul>
                {recipes.map(recipe => (
                <li key={recipe.id}>
                    <Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link>
                </li>
             ))}
            </ul>
            </BackgroundImage>
        </div>
    );
};
export default RecipeListPage;