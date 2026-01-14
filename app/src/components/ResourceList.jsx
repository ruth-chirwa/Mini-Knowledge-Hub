import ResourceCard from "./ResourceCard";

function ResourceList({ resources, onSelect }) {
  if (resources.length === 0) return <p>No resources found.</p>;

  return (
    <div>
      {resources.map((r) => (
        <ResourceCard key={r.id} resource={r} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default ResourceList;
