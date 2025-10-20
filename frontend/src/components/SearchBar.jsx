function SearchBar() {
  return (
    <form className="flex align-center gap-0.5">
      <input type="text" placeholder="Type your query" name="query" className="grow-1 border-1 border-black p-2 rounded-md placeholder-gray-600" />
      <button type="submit" className="bg-black text-white py-2 px-4 rounded-md cursor-pointer">Search</button>
    </form>
  );

}

export default SearchBar;
