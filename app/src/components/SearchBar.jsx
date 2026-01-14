function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search by title..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{ margin: "10px 0", padding: "5px", width: "200px" }}
    />
  );
}

export default SearchBar;
