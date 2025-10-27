import SearchPage from "./components/SearchPage";
import CreatePage from "./components/CreatePage";
import { useState } from "react";

function App() {
  const [currentPage, setCurrentPage] = useState("create");

  return (
    <>
      <div className="max-w-2xl mx-auto flex items-center gap-2 p-2">
        <div onClick={() => setCurrentPage("create")} className={`text-lg cursor-pointer ${currentPage === "create" ? "border-b-2 border-black" : ""}`}>create</div>
        <div onClick={() => setCurrentPage("search")} className={`text-lg cursor-pointer ${currentPage === "search" ? "border-b-2 border-black" : ""}`}>search</div>
      </div>
      <div className="max-w-2xl mx-auto my-5">
        {currentPage === "create" && <CreatePage />}
        {currentPage === "search" && <SearchPage />}
      </div>
    </>
  )
}

export default App;
