function SearchItem({ index, content }) {
  return (
    <div key={index} className="p-3 border rounded-lg">
      <p className="text-gray-700">{content}</p>
    </div>
  );
}
export default SearchItem;
