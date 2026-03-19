import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        const foods = data.recipes.map((item) => ({
          ...item,
          price: (Math.random() * 20 + 5).toFixed(2),
        }));
        setRecipes(foods);
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredFoods = recipes.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <nav className="navbar">
        <h2 className="logo">🍔 Foodie</h2>

        <input
          type="text"
          placeholder="Search food..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="modeBtn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </nav>

      <div className="container">
        {filteredFoods.map((food) => (
          <div className="card" key={food.id}>
            <div className="imgBox">
              <img src={food.image} alt={food.name} />
              <span className="price">$ {food.price}</span>
            </div>

            <h3>{food.name}</h3>
            <p><b>Cuisine:</b> {food.cuisine}</p>
            <p><b>Calories:</b> {food.caloriesPerServing}</p>
            <button className="viewBtn">View Recipe</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;