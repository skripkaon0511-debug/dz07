import recipes from "../recipes";
import { Link } from "react-router-dom";
import BackgroundImage from "../components/BackgroundImage";

const NotFoundPage = () => {
    return (
        <div>
            <BackgroundImage imageUrl="/images/404.jpg">
            
            <p className="check">Проверьте правильность URL или вернитесь на главную страницу.</p>
            <Link to="/">Вернуться на главную</Link>
            </BackgroundImage>
        </div>
    );
};
export default NotFoundPage;