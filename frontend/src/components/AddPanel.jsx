function AddPanel({ onSubmit, value, onChange }) {
  return (
    <form className="flex items-center gap-1" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Type something"
        name="content"
        className="grow ring ring-black p-2 rounded-md placeholder-gray-600 focus:outline-none focus:ring-2"
        value={value}
        onChange={onChange}
      />
      <button type="submit" className="bg-black text-white py-2 px-4 rounded-md cursor-pointer">Add</button>
    </form>
  );
}

export default AddPanel;
