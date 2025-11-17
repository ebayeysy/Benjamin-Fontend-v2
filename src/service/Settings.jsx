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
} from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import TrueMoney from '../assets/img/True_Money_Wallet.jpeg'

export default function Settings() {
    const [active, setActive] = useState("Overview");
    const [mobileView, setMobileView] = useState("sidebar");

    const menu = [
        { title: "General", icon: <FaHome /> },
        { title: "Query", icon: <FaDatabase /> },
        { title: "Notebooks", icon: <FaCogs /> },
        { title: "Alerts", icon: <FaBolt />, beta: true },
    ];

    const sections = [
        {
            title: "BILLING",
            items: [
                { title: "Billing Information", icon: <FaBolt /> },
                { title: "Billing Items", icon: <FaNetworkWired /> },
            ],
        },
        {
            title: "EDGE NETWORK",
            items: [
                { title: "Edge Requests", icon: <FaGlobe /> },
                { title: "Fast Data Transfer", icon: <FaDatabase /> },
                { title: "Image Optimization", icon: <FaCogs /> },
                { title: "ISR", icon: <FaCogs /> },
                { title: "Blob", icon: <FaDatabase /> },
                { title: "External Rewrites", icon: <FaNetworkWired /> },
                { title: "Microfrontends", icon: <FaCogs /> },
            ],
        },
        {
            title: "SERVICES",
            items: [
                { title: "AI Gateway", icon: <FaBrain /> },
                { title: "Workflows", icon: <FaNetworkWired />, beta: true },
            ],
        },
    ];

    return (
        <div className="min-h-screen flex text-white bg-[#0B0B0B]">
            <div className="container mx-auto max-w-[1320px] flex w-full">

                <aside className="hidden md:flex flex-col w-64 p-4 text-gray-400">
                    <div className="space-y-2 mb-6">
                        {menu.map((item) => (
                            <button
                                key={item.title}
                                onClick={() => setActive(item.title)}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active === item.title
                                    ? "bg-[#141414] text-white"
                                    : "hover:bg-[#141414] hover:text-white"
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

                    {sections.map((section) => (
                        <div key={section.title} className="mt-6">
                            <p className="text-[11px] font-semibold text-gray-500 mb-2 tracking-wide">
                                {section.title}
                            </p>
                            <div className="space-y-1">
                                {section.items.map((item) => (
                                    <button
                                        key={item.title}
                                        onClick={() => setActive(item.title)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active === item.title
                                            ? "bg-gray-800 text-white"
                                            : "hover:bg-gray-800 hover:text-white"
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
                </aside>

                <main className="hidden md:block flex-1 p-6 overflow-y-auto">
                    <MainContent active={active} />
                </main>

                <div className="md:hidden w-full p-6">
                    {mobileView === "sidebar" ? (
                        <>
                            <h1 className="text-2xl font-bold mb-6">Settings</h1>
                            <hr className="my-5 border-gray-700/70" />

                            <div className="space-y-3 mb-8">
                                {menu.map((item) => (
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

                            {sections.map((section, index) => (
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
                        <>
                            <button
                                onClick={() => setMobileView("sidebar")}
                                className="flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition"
                            >
                                <FaAngleLeft /> Settings
                            </button>
                            <MainContent active={active} />
                        </>
                    )}
                </div>

            </div>
        </div>
    );
}

function MainContent({ active }) {
    switch (active) {
        case "General":
            return <General />;
        case "Query":
            return <QueryPage />;
        case "Notebooks":
            return <NotebookPage />;
        case "Alerts":
            return <AlertsPage />;
        case "Vercel Functions":
            return <ComputePage name="Vercel Functions" />;
        case "External APIs":
            return <ComputePage name="External APIs" />;
        case "Billing Information":
            return <BillingInformation name="Billing Information" />;
        case "Billing Items":
            return <ComputePage name="Billing Items" />;
        case "Middleware":
            return <ComputePage name="Middleware" />;
        case "Edge Requests":
            return <EdgePage name="Edge Requests" />;
        case "Fast Data Transfer":
            return <EdgePage name="Fast Data Transfer" />;
        case "AI Gateway":
            return <ServicePage name="AI Gateway" />;
        case "Workflows":
            return <ServicePage name="Workflows" />;
        default:
            return <General />;
    }
}

function General() {
    const user = JSON.parse(localStorage.getItem('user'));
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(user?.access_tag || '');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <div className="space-y-8">
            <SettingCard
                title="Username"
                description="This is your URL namespace within Vercel."
            >


                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <StatCard title="Username" value={user?.username} />
                    <StatCard title="Points" value={user?.points}/>
                </div>
            </SettingCard>


            {/* <SettingCard
                title="Team Avatar"
                description="Upload or change your team’s avatar."
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full sm:rounded-full bg-gradient-to-br from-purple-500 to-blue-500"></div>
                        <p className="text-gray-400 text-sm">Recommended size: 256x256px</p>
                    </div>
                    <button className="bg-[#1A1A1A] hover:bg-[#222222] border border-gray-700 px-3 py-3 text-sm rounded-lg">
                        Upload
                    </button>
                </div>
            </SettingCard> */}

            <SettingCard
                title="Email"
                description="Enter the email addresses you want to use to log in with Vercel. Your primary email will be used for account-related notifications."
            >
                <div className="relative w-full">
                    <input
                        type="text"
                        value={user?.email}
                        readOnly
                        className="w-full bg-[#0F0F0F] border border-gray-700 rounded-lg px-3 py-3 text-sm text-gray-300 pr-10 focus:border-gray-500 outline-none"
                    />
                </div>
            </SettingCard>

            <SettingCard
                title="Acc Tag"
            >
                <div className="relative w-full">
                    <input
                        type="text"
                        value={user?.id}
                        readOnly
                        className="w-full bg-[#0F0F0F] border border-gray-700 rounded-lg px-3 py-3 text-sm text-gray-300 pr-10 focus:border-gray-500 outline-none"
                    />
                </div>
            </SettingCard>
        </div>
    );
}

function BillingInformation() {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="space-y-8">
            <SettingCard title="Billing Information" description="Manage and run your database queries.">
                <div class="flex items-center justify-center w-full">
                    <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                        <div class="flex flex-col items-center justify-center pt-5 pb-6">
                            <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                            </svg>
                            <p class="mb-2 text-sm text-gray-500 dark:text-gray-400"><span class="font-semibold">Click to upload</span> or drag and drop</p>
                            <p class="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                        </div>
                        <input id="dropzone-file" type="file" class="hidden" />
                    </label>
                </div>

            </SettingCard>

            <SettingCard
                title="Truemoney Gift"
                description="เติมเงินผ่านซองของขวัญ"
            >
                <div className="flex flex-col items-center gap-3 w-full">
                    <img
                        src={TrueMoney}
                        alt="TrueMoney"
                        className="w-full max-w-lg h-auto rounded-lg"
                    />
                    <div className="flex items-center w-full gap-3">
                        <input
                            type="text"
                            placeholder="ลิงค์ซองของขวัญ TrueMoney"
                            className="flex-1 bg-[#0F0F0F] border border-gray-700 rounded-lg px-3 py-3 text-sm outline-none placeholder-gray-500"
                        />
                        <button className="bg-[#1A1A1A] hover:bg-[#222222] border border-gray-700 px-4 py-3 text-sm rounded-lg whitespace-nowrap">
                            Tupop
                        </button>
                    </div>
                </div>
            </SettingCard>
        </div>
    );
}

function QueryPage() {
    return (
        <SettingCard title="Query" description="Manage and run your database queries.">
            <p className="text-gray-300 text-sm">Query tools and data management here.</p>
        </SettingCard>
    );
}

function NotebookPage() {
    return (
        <SettingCard title="Notebooks" description="Create, edit, and manage notebooks.">
            <p className="text-gray-300 text-sm">Your notebook workspace.</p>
        </SettingCard>
    );
}

function AlertsPage() {
    return (
        <SettingCard title="Alerts" description="Monitor system alerts and issues.">
            <p className="text-gray-300 text-sm">No new alerts right now.</p>
        </SettingCard>
    );
}

function ComputePage({ name }) {
    return (
        <SettingCard title={name} description={`Configuration for ${name}.`}>
            <p className="text-gray-300 text-sm">
                Manage compute settings for {name}.
            </p>
        </SettingCard>
    );
}

function EdgePage({ name }) {
    return (
        <SettingCard title={name} description={`Manage settings for ${name}.`}>
            <p className="text-gray-300 text-sm">
                This page contains configuration options for {name}.
            </p>
        </SettingCard>
    );
}

function ServicePage({ name }) {
    return (
        <SettingCard title={name} description={`Manage ${name} services.`}>
            <p className="text-gray-300 text-sm">
                Settings and API integrations for {name}.
            </p>
        </SettingCard>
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

function StatCard({ title, value, soll }) {
    return (
        <div className="bg-[#141414] p-4 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-2xl font-bold mt-1 text-white">{value}</p>
        </div>
    );
}
