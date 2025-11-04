import { useState } from "react";

function CreateForm({ onCreate }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(content);
  }

  return (
    <>
      <div className="text-3xl font-semibold mb-3">Create another document</div>
      <form class="flex flex-col" onSubmit={handleSubmit}>
        <textarea
          className="border border-black focus:border-black focus:outline-none focus:ring-0"
          placeholder="Type or paste your text here..."
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)} />
        <button className="mt-2 bg-black text-white py-2 cursor-pointer">Create</button>
      </form>
    </>
  );
}

export default CreateForm;
