import React, { useState } from "react";

function RecipeBook() {
  const [recipes, setRecipes] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Add Recipe
  const handleAddRecipe = (e) => {
    e.preventDefault();
    if (!name || !description) {
      alert("Please fill all fields!");
      return;
    }
    const newRecipe = { id: Date.now(), name, description };
    setRecipes([...recipes, newRecipe]);
    setName("");
    setDescription("");
  };

  // Delete Recipe
  const handleDelete = (id) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍽️ Recipe Book</h1>

      {/* Add Recipe Form */}
      <form onSubmit={handleAddRecipe} style={styles.form}>
        <input
          type="text"
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Recipe Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Add Recipe
        </button>
      </form>

      {/* Recipe List */}
      <h2>All Recipes</h2>
      {recipes.length === 0 ? (
        <p>No recipes added yet!</p>
      ) : (
        <ul style={styles.list}>
          {recipes.map((recipe) => (
            <li key={recipe.id} style={styles.card}>
              <h3>{recipe.name}</h3>
              <p>{recipe.description}</p>
              <button
                onClick={() => handleDelete(recipe.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Simple Inline Styling
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "10px",
    background: "#f8f9fa",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    height: "80px",
  },
  button: {
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  card: {
    background: "white",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  deleteButton: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

export default RecipeBook;
