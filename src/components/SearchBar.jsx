function SearchBar({ onSearch }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search projects..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;