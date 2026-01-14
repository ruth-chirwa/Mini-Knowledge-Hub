import { useState, useEffect } from "react";
import ResourceList from "./components/ResourceList";
import Filter from "./components/FilterCategory";
import Search from "./components/SearchBar";
import Modal from "./components/Modal";
import resourcesData from "./data/data.json";
import "./styles/app.css";

function App() {

  const [resources, setResources] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [selectedResource, setSelectedResource] = useState(null);
  const [loading, setLoading] = useState(true);


  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Load data on mount
  useEffect(() => {
    setTimeout(() => {
      setResources(resourcesData);
      setLoading(false);
    }, 800);
  }, []);

  //Filter resources based on category, difficulty, and search text
  const filteredResources = resources.filter((r) => {
    return (
      (categoryFilter === "All" || r.category === categoryFilter) &&
      (difficultyFilter === "All" || r.difficulty === difficultyFilter) &&
      r.title.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  // SAVE FAVORITES
  function toggleFavorite(id) {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((fav) => fav !== id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  }

 
  return (
    <div className="container">
      <h1>Mini Knowledge Hub</h1>

      <Filter
        category={categoryFilter}
        setCategory={setCategoryFilter}
        difficulty={difficultyFilter}
        setDifficulty={setDifficultyFilter}
      />

      <Search searchText={searchText} setSearchText={setSearchText} />

      {loading ? (
        <p>Loading resources...</p>
      ) : (
        <ResourceList
          resources={filteredResources}
          onSelect={setSelectedResource}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {selectedResource && (
        <Modal
          resource={selectedResource}
          onClose={() => setSelectedResource(null)}
        />
      )}
    </div>
  );
}

export default App;
