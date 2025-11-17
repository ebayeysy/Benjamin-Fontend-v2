export default function StoreItemCard({ item }) {
  return (
    <div className="border rounded-lg p-4 shadow-md bg-white">
      <h2 className="text-xl font-bold">{item.name}</h2>
      <p className="text-gray-500">{item.description}</p>
      <p className="text-lg font-semibold mt-2">{item.price} Points</p>
      <p className="text-sm mt-1">Stock: {item.stock}</p>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Buy
      </button>
    </div>
  );
}
