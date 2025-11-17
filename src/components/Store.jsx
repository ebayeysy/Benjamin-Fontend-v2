import { useEffect, useState } from "react";
import { storeApi } from "../api/api";
import StoreItemCard from "./StoreItemCard";

export default function Store() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await storeApi.getItems();
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl mb-4 font-semibold">Store</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <StoreItemCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}
