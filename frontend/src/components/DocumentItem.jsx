function DocumentItem({ index, content }) {
  return (
    <div key={index} className="p-3 shadow-sm hover:shadow-md transition-shadow duration-300">
      <p className="text-gray-700">{content}</p>
    </div>
  );
}
export default DocumentItem;
