function NavBar({ currentTab, setCurrentTab }) {
  return (
    <div className="max-w-2xl mx-auto flex items-center gap-2 p-2">
      <div onClick={() => setCurrentTab("create")} className={`text-lg cursor-pointer ${currentTab === "create" ? "border-b-2 border-black" : ""}`}>create</div>
      <div onClick={() => setCurrentTab("search")} className={`text-lg cursor-pointer ${currentTab === "search" ? "border-b-2 border-black" : ""}`}>search</div>
    </div>
  )
}

export default NavBar;
