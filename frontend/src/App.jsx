import SearchPage from "./components/SearchPage";
import CreatePage from "./components/CreatePage";
import { useState } from "react";
import NavBar from "./components/NavBar";

function App() {
  const [currentTab, setCurrentTab] = useState("create");

  return (
    <>
      <NavBar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <div className="max-w-2xl mx-auto my-5">
        {currentTab === "create" && <CreatePage />}
        {currentTab === "search" && <SearchPage />}
      </div>
    </>
  )
}

export default App;
