function AddPanel() {
  return (
    <form className="flex items-center gap-0.5">
      <input type="text" placeholder="Type something" name="query" className="grow-1 border-1 border-black p-2 rounded-md placeholder-gray-600" />
      <button type="submit" className="bg-black text-white py-2 px-4 rounded-md cursor-pointer">Add</button>
    </form>
  );
}

export default AddPanel;
