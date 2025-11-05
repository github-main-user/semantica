import { useEffect, useState } from "react";
import Modal from "./components/Modal";
import SearchBar from "./components/SearchBar";
import DocumentItem from "./components/DocumentItem";
import CreateForm from "./components/CreateForm";
import { createDocument, searchDocuments } from "./services/api";

function App() {
  const [documents, setDocuments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = async (query) => {
    try {
      const data = await searchDocuments(query);
      setDocuments(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreation = async (content) => {
    try {
      await createDocument(content);
      await handleSearch("");
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
    }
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
            <DocumentItem key={doc.id} index={index} content={doc.content} />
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
