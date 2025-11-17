import { Routes, Route } from "react-router-dom";
import AdminStore from "./pages/AdminStore";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminRoutes() {
  return (
    <>
      <AdminSidebar />
      <div className="ml-64 p-6 w-full">
        <Routes>
          <Route path="store" element={<AdminStore />} />
        </Routes>
      </div>
    </>
  );
}
