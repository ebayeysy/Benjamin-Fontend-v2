import React, { useState } from "react";
import { FaChevronDown, FaArrowLeft, FaChartBar, FaNetworkWired, FaDatabase, FaCog } from "react-icons/fa";

export default function Dashboard() {
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const [mobileView, setMobileView] = useState("sidebar");
  const [active, setActive] = useState("Overview");

  const menuItems = [
    { title: "Overview", icon: <FaChartBar className="text-blue-400" /> },
    { title: "Networking", icon: <FaNetworkWired className="text-green-400" /> },
    { title: "Data Cache", icon: <FaDatabase className="text-yellow-400" /> },
    { title: "Functions", icon: <FaCog className="text-purple-400" /> },
  ];
  return (
    <div className="min-h-screen flex text-white">
      <div className="mx-auto max-w-[1320px] flex w-full">
        <aside className="hidden md:flex w-64 p-5 flex-col r ounded-xl">
          <h1 className="text-xl font-semibold mb-6 text-gray-200 flex items-center gap-2">
            Usage
          </h1>

          <div className="space-y-2 flex-1 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.title}
                onClick={() => setActive(item.title)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${active === item.title
                    ? "bg-blue-600/20 text-blue-400 border border-blue-600/40"
                    : "text-gray-300 hover:bg-[#1A1A1A] hover:text-white border border-transparent"
                  }`}
              >
                {item.icon}
                {item.title}
              </button>
            ))}
          </div>
        </aside>

        {/* 📱 Mobile Sidebar */}
        <div className="md:hidden w-full p-6">
          {mobileView === "sidebar" ? (
            <>
              <h1 className="text-2xl font-bold mb-6 text-center">Usage</h1>
              <div className="space-y-3">
                <MobileSection
                  title="Overview"
                  items={["Networking", "Data Cache", "Functions"]}
                  onSelect={() => setMobileView("content")}
                />
                <MobileSection
                  title="Networking"
                  items={["Fast Data Transfer", "Edge Requests", "Routing"]}
                  onSelect={() => setMobileView("content")}
                />
                <MobileSection
                  title="Data Cache"
                  items={["Reads", "Writes", "Bandwidth"]}
                  onSelect={() => setMobileView("content")}
                />
                <MobileSection
                  title="Functions"
                  items={["Invocations", "CPU Time"]}
                  onSelect={() => setMobileView("content")}
                />
              </div>
              <div className="mt-8">
                <button className="w-full py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">
                  Manage Plan
                </button>
              </div>
            </>
          ) : (
            <>
              {/* ปุ่มย้อนกลับ */}
              <button
                onClick={() => setMobileView("sidebar")}
                className="flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition"
              >
                <FaArrowLeft /> Back
              </button>

              <MainContent
                active={active}
                selectedRange={selectedRange}
                setSelectedRange={setSelectedRange}
              />

            </>
          )}
        </div>


        <main className="hidden md:block flex-1 p-8 overflow-y-auto">
          <MainContent
            active={active}
            selectedRange={selectedRange}
            setSelectedRange={setSelectedRange}
          />

        </main>
      </div>
    </div>
  );
}

/* --------------------- Components --------------------- */

function Section({ title, items }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-2 py-2 rounded-lg hover:bg-[#1a1a1a] transition text-sm font-medium"
      >
        {title}
        <FaChevronDown
          className={`text-gray-400 text-xs transition-transform ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <ul className="ml-3 mt-1 space-y-1 text-gray-400 text-sm">
          {items.map((item) => (
            <li key={item} className="hover:text-white cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileSection({ title, items, onSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#111111] border border-gray-800 rounded-xl p-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center font-medium text-sm mb-2"
      >
        {title}
        <FaChevronDown
          className={`text-gray-400 text-xs transition-transform ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <ul className="space-y-2 text-gray-400 text-sm">
          {items.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-white transition"
              onClick={onSelect}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MainContent({ active, selectedRange, setSelectedRange }) {
  switch (active) {
    case "Overview":
      return <OverviewPage selectedRange={selectedRange} setSelectedRange={setSelectedRange} />;
    case "Networking":
      return <NetworkingPage />;
    case "Data Cache":
      return <DataCachePage />;
    case "Functions":
      return <FunctionsPage />;
    default:
      return <OverviewPage selectedRange={selectedRange} setSelectedRange={setSelectedRange} />;
  }
}


function OverviewPage({ selectedRange, setSelectedRange }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <select
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value)}
          className="bg-[#141414] border border-gray-700 rounded-lg px-3 py-2 text-sm"
        >
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
        <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
          Upgrade to Pro
        </button>
      </div>

      <div className="bg-[#121212] border border-gray-800 rounded-2xl p-6 mb-8 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Overview</h2>
        <table className="w-full text-sm">
          <tbody>
            <Row name="Fast Data Transfer" usage="48.4 MB / 100 GB" />
            <Row name="Edge Requests" usage="743 / 1M" />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NetworkingPage() {
  return (
    <div className="bg-[#121212] border border-gray-800 rounded-2xl p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Networking</h2>
      <p className="text-gray-400 mb-4">ข้อมูลการเชื่อมต่อภายในระบบ</p>

      <div className="flex gap-4">
        <div className="flex-1 bg-[#0F0F0F] p-4 rounded-xl border border-gray-800">
          <h3 className="font-semibold mb-2">Fast Data Transfer</h3>
          <p className="text-gray-400 text-sm">Bandwidth ใช้ไป 48.4 MB / 100 GB</p>
        </div>
        <div className="flex-1 bg-[#0F0F0F] p-4 rounded-xl border border-gray-800">
          <h3 className="font-semibold mb-2">Routing Status</h3>
          <p className="text-gray-400 text-sm">Edge requests: 743 / 1M</p>
        </div>
      </div>
    </div>
  );
}


function Row({ name, usage }) {
  return (
    <tr className="border-b border-gray-800 hover:bg-[#1A1A1A]/40 transition">
      <td className="py-3">{name}</td>
      <td className="text-right py-3 text-gray-300">{usage}</td>
    </tr>
  );
}
