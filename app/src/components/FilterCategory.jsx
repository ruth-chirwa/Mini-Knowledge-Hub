function FilterCategory({ category, setCategory, difficulty, setDifficulty }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="AI">AI</option>
        <option value="Cybersecurity">Cybersecurity</option>
        <option value="Web">Web</option>
        <option value="Networking">Networking</option>
      </select>

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        <option value="All">All Difficulty</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
  );
}

export default FilterCategory;
