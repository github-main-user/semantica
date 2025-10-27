import { useState } from "react";
import AddPanel from "./AddPanel";

function CreatePage() {
  const [content, setContent] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8000/documents/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    }).then(() => {
      setContent("");
    });
  };

  const onChange = (e) => {
    setContent(e.target.value);
  };

  return (
    <>
      <h1 className="text-4xl mb-3 font-semibold">Add a new record</h1>
      <AddPanel onSubmit={onSubmit} value={content} onChange={onChange} />
    </>
  );
}

export default CreatePage;
