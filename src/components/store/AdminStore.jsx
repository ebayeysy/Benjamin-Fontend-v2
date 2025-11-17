import { useEffect, useState } from "react";
import { storeApi } from "../../api/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function AdminStore() {
    const navigate = useNavigate();

    const [items, setItems] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
        stock: "",
    });

    const loadItems = async () => {
        try {
            const res = await storeApi.getItems();
            setItems(res.data);
        } catch (err) {
            toast.error("โหลดสินค้าไม่สำเร็จ");
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAddItem = async (e) => {
        e.preventDefault(); 
        try {
            await storeApi.createItem({
                name: form.name,
                price: Number(form.price),
                description: form.description,
                stock: Number(form.stock)
            });
            toast.success("เพิ่มสินค้าแล้วจ้า");
            setForm({ name: "", price: "", description: "", stock: "" });
            loadItems();
        } catch (err) {
            toast.error("เพิ่มสินค้าไม่สำเร็จ");
        }
    };


    const handleEditItem = (item) => {
        setEditingId(item._id);
        setForm({
            name: item.name,
            price: item.price,
            description: item.description,
            stock: item.stock,
        });
    };

    const handleUpdateItem = async () => {
        try {
            await storeApi.updateItem(editingId, form);
            toast.success("แก้ไขข้อมูลเรียบร้อย");
            setEditingId(null);
            setForm({ name: "", price: "", description: "", stock: "" });
            loadItems();
        } catch (err) {
            toast.error("แก้ไขไม่สำเร็จ");
        }
    };

    const handleDeleteItem = async (id) => {
        try {
            await storeApi.deleteItem(id);
            toast.success("ลบสินค้าเรียบร้อย");
            loadItems();
        } catch (err) {
            toast.error("ลบไม่สำเร็จ");
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto text-white">
            <h1 className="text-3xl font-bold mb-6">Admin Store Management</h1>

            {/* Form */}
            <div className="bg-[#111] p-5 rounded-xl mb-6 shadow-lg">
                <h2 className="text-xl font-semibold mb-4">
                    {editingId ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="ชื่อสินค้า"
                        value={form.name}
                        onChange={handleChange}
                        className="bg-[#222] p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="ราคา"
                        value={form.price}
                        onChange={handleChange}
                        className="bg-[#222] p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="จำนวน"
                        value={form.stock}
                        onChange={handleChange}
                        className="bg-[#222] p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="description"
                        placeholder="คำอธิบาย"
                        value={form.description}
                        onChange={handleChange}
                        className="bg-[#222] p-3 rounded-lg"
                    />
                </div>

                {editingId ? (
                    <>
                        <button
                            onClick={handleUpdateItem}
                            className="bg-blue-600 w-full py-2 rounded-lg hover:bg-blue-700"
                        >
                            อัปเดตสินค้า
                        </button>

                        <button
                            onClick={() => {
                                setEditingId(null);
                                setForm({ name: "", price: "", description: "", stock: "" });
                            }}
                            className="bg-gray-600 w-full py-2 rounded-lg mt-2 hover:bg-gray-700"
                        >
                            ยกเลิก
                        </button>
                    </>
                ) : (
                    <button
                        onClick={handleAddItem}
                        className="bg-green-600 w-full py-2 rounded-lg hover:bg-green-700"
                    >
                        เพิ่มสินค้า
                    </button>
                )}
            </div>

            {/* Items List */}
            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item._id}
                        className="bg-[#111] p-4 rounded-xl flex items-center justify-between"
                    >
                        <div>
                            <p className="text-lg font-semibold">{item.name}</p>
                            <p className="text-gray-400">ราคา: {item.price} บาท</p>
                            <p className="text-gray-400">สต็อก: {item.stock}</p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => handleEditItem(item)}
                                className="bg-yellow-500 px-4 py-2 rounded-lg hover:bg-yellow-600"
                            >
                                แก้ไข
                            </button>

                            <button
                                onClick={() => handleDeleteItem(item._id)}
                                className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
                            >
                                ลบ
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
