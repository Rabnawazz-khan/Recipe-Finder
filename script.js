const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipesContainer = document.getElementById("recipesContainer");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchRecipes(query);
  } else {
    recipesContainer.innerHTML = "<p>Please enter a recipe name!</p>";
  }
});

async function fetchRecipes(query) {
  recipesContainer.innerHTML = "<p>Loading delicious recipes...</p>";
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await response.json();

    if (data.meals) {
      displayRecipes(data.meals);
    } else {
      recipesContainer.innerHTML = "<p>No recipes found! Try another name 🍔</p>";
    }
  } catch (error) {
    recipesContainer.innerHTML = "<p>⚠️ Error fetching recipes. Try again!</p>";
  }
}

function displayRecipes(meals) {
  recipesContainer.innerHTML = "";
  meals.forEach((meal) => {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");

    recipeCard.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <h3>${meal.strMeal}</h3>
      <button class="view-btn" onclick="viewRecipe('${meal.idMeal}')">View Recipe</button>
    `;

    recipesContainer.appendChild(recipeCard);
  });
}

async function viewRecipe(id) {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const data = await response.json();
  const meal = data.meals[0];

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(
        `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
      );
    } else break;
  }

  recipesContainer.innerHTML = `
    <div class="recipe-details">
      <h2>${meal.strMeal}</h2>
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <h3>🥗 Ingredients:</h3>
      <ul>${ingredients.map((ing) => `<li>${ing}</li>`).join("")}</ul>
      <h3>📋 Instructions:</h3>
      <p>${meal.strInstructions}</p>
      <button onclick="fetchRecipes('${meal.strMeal}')">⬅ Back</button>
    </div>
  `;
}
