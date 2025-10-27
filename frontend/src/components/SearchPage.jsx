import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import SearchItem from "./SearchItem";

function SearchPage() {
  const [documents, setDocuments] = useState([]);

  const handleSearch = (query) => {
    fetch(`http://localhost:8000/documents/?query=${query}`,
      {
        headers: {
          "Content-Type": "application/json",
        }
      })
      .then((response) => response.json())
      .then((data) => setDocuments(data));
  };

  useEffect(() => {
    handleSearch("");
  }, [])

  return (
    <>
      <h1 className="text-4xl mb-3 font-semibold">Search</h1>
      <SearchBar onSearch={handleSearch} />
      <div className="mt-4 flex flex-col gap-2">
        {documents.map((doc, index) => (
          <SearchItem index={index} content={doc.content} />
        ))}
      </div>
    </>
  );
}

export default SearchPage;
