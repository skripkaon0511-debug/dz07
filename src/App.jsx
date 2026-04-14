import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeListPage from './pages/RecipeListPage'
import NotFoundPage from './pages/NotFoundPage'
import recipes from './recipes'
import BackgroundImage from './components/BackgroundImage'

import './App.css'

function App() {
  const setActive = ({isActive}) => ({
    color: isActive ? 'red' : "black",
    fontWeight: isActive ? 'bold' : 'normal',
  })

  return (
    <div className='home-page'>
    
    <header>
      <nav className='nav'>
        <NavLink to="/" style={setActive}>На главную</NavLink>
        <NavLink to="/recipes" style={setActive}>Рецепты</NavLink>

        {/*пустая ссылка для проверки ошибочной страницы */}
        <NavLink to="/blog" style={setActive}>Блог пользователей</NavLink> 

      </nav>
    </header>
    
    <Routes>
     <Route path="/recipes" element={<RecipeListPage />} />
     
     <Route path="/" element={<div className="welcome">"Добро пожаловать в книгу рецептов!"</div>} />  
     <Route path="/recipes/:recipeId" element={<RecipeDetailPage/>} />
     <Route path="*" element={<NotFoundPage />} />
    </Routes>
    
    </div>
  )
}

export default App
