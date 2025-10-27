import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-1">
      <input
        type="text"
        placeholder="Type your query"
        name="query"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="grow ring ring-black p-2 rounded-md placeholder-gray-600 focus:outline-none focus:ring-2"
      />
      <button
        type="submit"
        className="bg-black text-white py-2 px-4 rounded-md cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
