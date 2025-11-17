import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { storeService } from "../services/storeService";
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
            const res = await storeService.getItems();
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
        if (!form.name || !form.price || !form.stock) {
            toast.error("กรุณากรอกชื่อ, ราคา และจำนวนสินค้าให้ครบ");
            return;
        }
        try {
            await storeService.createItem({
                name: form.name,
                price: Number(form.price),
                description: form.description,
                stock: Number(form.stock),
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
            await storeService.updateItem(editingId, form);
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
            await storeService.deleteItem(id);
            toast.success("ลบสินค้าเรียบร้อย");
            loadItems();
        } catch (err) {
            toast.error("ลบไม่สำเร็จ");
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-white mb-6">Admin Settings</h1>
            <SettingCard title="System Health" description={editingId ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}>


                {/* Form */}
                <div className="mb-6">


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

                        <button onClick={handleAddItem} className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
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
            </SettingCard >
        </div>
    );
}

function SettingCard({ title, description, children }) {
    return (
        <div className="bg-[#0B0B0B] border-2 border-[#242424] rounded-xl p-6 mb-8 shadow-lg">
            <h2 className="text-lg font-semibold mb-1">{title}</h2>
            <p className="text-gray-400 text-sm mb-4">{description}</p>
            {children}
        </div>
    );
}
