function ResourceCard({ resource, onSelect }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
      onClick={() => onSelect(resource)} 
    >
      <h3>{resource.title}</h3>
      <p>Category: {resource.category}</p>
      <p>Difficulty: {resource.difficulty}</p>
      <p>{resource.shortDesc}</p>
    </div>
  );
}

export default ResourceCard;
