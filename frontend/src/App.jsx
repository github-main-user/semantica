import { useEffect, useState } from "react";
import Modal from "./components/Modal";
import SearchBar from "./components/SearchBar";
import DocumentItem from "./components/DocumentItem";
import CreateForm from "./components/CreateForm";

function App() {
  const [documents, setDocuments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleCreation = (content) => {
    fetch("http://localhost:8000/documents/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    }).then((response) => {
      if (response.ok) {
        handleSearch("");
        setIsModalOpen(false);
      }
    });
  };

  useEffect(() => {
    handleSearch("");
  }, [])

  return (
    <>
      <div className="max-w-2xl mx-auto my-5">
        <h1 className="text-4xl mb-3 font-semibold">Semantica</h1>
        <SearchBar onSearch={handleSearch} />
        <div className="flex mt-2">
          <div className="py-2 px-4 text-white bg-black cursor-pointer" onClick={() => setIsModalOpen(true)}>Create New</div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {documents.map((doc, index) => (
            <DocumentItem index={index} content={doc.content} />
          ))}
        </div>
      </div>
      {
        isModalOpen &&
        <Modal closeDialog={() => setIsModalOpen(false)}>
          <CreateForm onCreate={handleCreation} />
        </Modal>
      }
    </>
  );
}

export default App;
