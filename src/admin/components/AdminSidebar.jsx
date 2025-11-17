import React, { useState } from "react";
import {
  FaTimesCircle,
  FaAngleLeft,
  FaUserCog,
  FaCreditCard,
  FaUsers,
  FaShieldAlt,
  FaBell,
  FaRegCopy,
  FaHome,
  FaDatabase,
  FaBolt,
  FaGlobe,
  FaNetworkWired,
  FaCogs,
  FaBrain,
  FaChartLine,
  FaListAlt,
} from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import AdminStore from "../pages/AdminStore";


export default function AdminSidebar() {
  const [active, setActive] = useState("Dashboard");
  const [mobileView, setMobileView] = useState("sidebar");

  const adminMenu = [
    { title: "Dashboard", icon: <FaChartLine /> },
    // เพิ่ม Users Management
    { title: "Store Management", icon: <FaUsers /> },
    { title: "Query", icon: <FaDatabase /> },
    { title: "System Logs", icon: <FaListAlt /> },
    { title: "Alerts", icon: <FaBell />, beta: true },
  ];

  const adminSections = [
    {
      title: "ADMIN SETTINGS",
      items: [
        { title: "Admin Settings", icon: <FaCogs /> }, // ตั้งค่าแอดมิน
        { title: "API Keys", icon: <FaShieldAlt /> }, // การจัดการ API Key
      ],
    },
    {
      title: "PLATFORM TOOLS",
      items: [
        { title: "Notebooks", icon: <FaCogs /> },
        { title: "AI Gateway Config", icon: <FaBrain /> },
        { title: "Workflows Config", icon: <FaNetworkWired />, beta: true },
      ],
    },
    {
      title: "BILLING & USAGE (Admin View)",
      items: [
        { title: "Billing Overview", icon: <FaCreditCard /> },
        { title: "Resource Usage", icon: <FaBolt /> },
      ],
    },
  ];

  const renderSidebarItems = (menuItems) => (
    <div className="space-y-2">
      {menuItems.map((item) => (
        <button
          key={item.title}
          onClick={() => {
            setActive(item.title);
            setMobileView("content");
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active === item.title
            ? "bg-[#141414] text-white"
            : "hover:bg-[#141414] hover:text-white text-gray-400" // เพิ่ม text-gray-400 ใน default state
            }`}
        >
          <div className="flex items-center gap-3">
            {item.icon}
            {item.title}
          </div>
          {item.beta && (
            <span className="text-[10px] bg-pink-600 text-white px-2 py-[2px] rounded-md">
              New
            </span>
          )}
        </button>
      ))}
    </div>
  );


  return (
    <div className="min-h-screen flex text-white bg-[#0B0B0B]">
      <div className="container mx-auto max-w-[1320px] flex w-full">

        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 p-4 text-gray-400">
          <h2 className="text-xl font-bold mb-6 text-white">Admin Panel</h2>
          <div className="space-y-6">
            {renderSidebarItems(adminMenu)}

            {adminSections.map((section, index) => (
              <div key={section.title} className="mt-6">
                <p className="text-[11px] font-semibold text-gray-500 mb-2 tracking-wide uppercase">
                  {section.title}
                </p>
                {renderSidebarItems(section.items)}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content Area (Desktop) */}
        <main className="hidden md:block flex-1 p-6 overflow-y-auto">
          <MainContent active={active} />
        </main>

        {/* Mobile View */}
        <div className="md:hidden w-full p-6">
          {mobileView === "sidebar" ? (
            <>
              <h1 className="text-2xl font-bold mb-6">Admin Settings</h1>
              <hr className="my-5 border-gray-700/70" />

              {/* Mobile Main Menu */}
              <div className="space-y-3 mb-8">
                {adminMenu.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => {
                      setActive(item.title);
                      setMobileView("content");
                    }}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${active === item.title
                      ? "bg-[#141414] text-white"
                      : "bg-[#111111] text-gray-400 hover:bg-[#1A1A1A] hover:text-white"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      {item.title}
                    </div>
                    {item.beta && (
                      <span className="text-[10px] bg-pink-600 text-white px-2 py-[2px] rounded-md">
                        New
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Mobile Sections */}
              {adminSections.map((section, index) => (
                <div key={section.title} className={`${index !== 0 ? "mt-10" : ""}`}>
                  <p className="text-[11px] font-semibold text-gray-500 mb-3 tracking-wide uppercase">
                    {section.title}
                  </p>
                  <div className="space-y-3">
                    {section.items.map((item) => (
                      <button
                        key={item.title}
                        onClick={() => {
                          setActive(item.title);
                          setMobileView("content");
                        }}
                        className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${active === item.title
                          ? "bg-[#141414] text-white"
                          : "bg-[#111111] text-gray-400 hover:bg-[#1A1A1A] hover:text-white"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          {item.icon}
                          {item.title}
                        </div>
                        {item.beta && (
                          <span className="text-[10px] bg-pink-600 text-white px-2 py-[2px] rounded-md">
                            Beta
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </>
          ) : (
            // Mobile Content
            <>
              <button
                onClick={() => setMobileView("sidebar")}
                className="flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition"
              >
                <FaAngleLeft /> Admin Settings
              </button>
              <MainContent active={active} />
            </>
          )}
        </div>

      </div>
    </div>
  );
}

// =========================================================
//                  MAIN CONTENT SWITCHER
// =========================================================

function MainContent({ active }) {
  switch (active) {
    // ADMIN MANAGEMENT
    case "Dashboard":
      return <AdminDashboardPage />;
    case "Store Management":
      return <AdminStore />;
    case "System Logs":
      return <SystemLogsPage />;
    case "Query":
      return <QueryPage />;
    case "Alerts":
      return <AlertsPage />;

    // ADMIN SETTINGS
    case "Admin Settings":
      return <AdminSettingsPage />;
    case "API Keys":
      return <ApiKeysManagement />;

    // PLATFORM TOOLS
    case "Notebooks":
      return <NotebookPage />;
    case "AI Gateway Config":
      return <ServicePage name="AI Gateway Config" />;
    case "Workflows Config":
      return <ServicePage name="Workflows Config" />;

    // BILLING & USAGE
    case "Billing Overview":
      return <BillingOverview />;
    case "Resource Usage":
      return <ResourceUsage />;

    default:
      return <AdminDashboardPage />;
  }
}

function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white mb-6">Admin Dashboard Overview</h1>
      <SettingCard title="System Health" description="Monitor the overall status of the platform.">
        <p className="text-green-400 text-xl font-semibold flex items-center gap-2">
          <FiCheckCircle className="text-2xl" /> All Systems Operational
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <StatCard title="Total Users" value="1,245" />
          <StatCard title="Active Queries" value="87" />
          <StatCard title="Server Load" value="25%" />
        </div>
      </SettingCard>

      <SettingCard title="Quick Actions" description="Common administrative tasks.">
        <div className="flex flex-wrap gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
            Restart Services
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
            Clear Cache
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200">
            Run Diagnostics
          </button>
        </div>
      </SettingCard>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-[#141414] p-4 rounded-lg border border-gray-700">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold mt-1 text-white">{value}</p>
    </div>
  );
}


function SystemLogsPage() {
  return (
    <SettingCard title="System Logs" description="Review all critical system activities and audit trails.">
      <p className="text-gray-300 text-sm">A searchable and filterable log viewer for debugging and auditing purposes.</p>
    </SettingCard>
  );
}

function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white mb-6">Admin Settings</h1>
      <SettingCard title="Maintenance Mode" description="Enable or disable maintenance mode for the entire platform.">
        <label className="inline-flex items-center cursor-pointer">
          <input type="checkbox" value="" className="sr-only peer" />
          <div className="relative w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          <span className="ms-3 text-sm font-medium text-gray-300">Enable Maintenance Mode</span>
        </label>
      </SettingCard>

      <SettingCard title="Security Configuration" description="Manage security policies and two-factor authentication requirements.">
        <p className="text-gray-300 text-sm">Security settings will be here.</p>
      </SettingCard>
    </div>
  );
}

function ApiKeysManagement() {
  return (
    <SettingCard title="API Key Management" description="Create, revoke, and manage master API keys for system access.">
      <p className="text-gray-300 text-sm">List of API keys and generation form.</p>
    </SettingCard>
  );
}

function BillingOverview() {
  return (
    <SettingCard title="Billing Overview (Admin)" description="Centralized view of all user billing and subscription data.">
      <p className="text-gray-300 text-sm">Summary of total revenue, active subscriptions, and payment history.</p>
    </SettingCard>
  );
}

function ResourceUsage() {
  return (
    <SettingCard title="Resource Usage" description="Detailed metrics on platform resource consumption (CPU, Memory, Bandwidth).">
      <p className="text-gray-300 text-sm">Charts and reports for resource monitoring and capacity planning.</p>
    </SettingCard>
  );
}

function QueryPage() {
  return (
    <SettingCard title="Query" description="Access and run internal data queries for reporting and diagnostics.">
      <p className="text-gray-300 text-sm">Admin query interface.</p>
    </SettingCard>
  );
}

function NotebookPage() {
  return (
    <SettingCard title="Notebooks" description="Management of shared and system-level notebooks for internal reports.">
      <p className="text-gray-300 text-sm">Admin notebook management.</p>
    </SettingCard>
  );
}

function AlertsPage() {
  return (
    <SettingCard title="Alerts (Admin)" description="Global monitoring of all system alerts and notifications.">
      <p className="text-gray-300 text-sm">Critical system alerts dashboard.</p>
    </SettingCard>
  );
}

function ServicePage({ name }) {
  return (
    <SettingCard title={name} description={`Admin-level configuration for ${name}.`}>
      <p className="text-gray-300 text-sm">
        Manage service configurations for {name}.
      </p>
    </SettingCard>
  );
}


function SettingCard({ title, description, children }) {
  return (
    <div className="bg-[#0B0B0B] border-2 border-[#242424] rounded-xl p-6 mb-8 shadow-lg">
      <h2 className="text-xl font-semibold mb-1 text-white">{title}</h2>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      {children}
    </div>
  );
}
