import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [meals, setMeals] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken')
      .then(res => res.json())
      .then(data => setMeals(data.meals || []))
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>Dynamic React Apps</h1>
        <p>Products Showcase & Food Recipes</p>
      </header>

      <section className="section">
        <h2>Products</h2>
        <div className="grid">
          {products.map(product => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className={product.price > 100 ? 'price-high' : 'price'}>{product.price}$</p>
              <p className="category">{product.category}</p>
              <button className="btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Chicken Recipes</h2>
        <div className="grid">
          {meals.map(meal => (
            <div key={meal.idMeal} className="card">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <h3>{meal.strMeal}</h3>
              <p>{meal.strArea}</p>
              <p>{meal.strCategory}</p>
              <button className="btn" onClick={() => alert(meal.strInstructions)}>Show Recipe</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
