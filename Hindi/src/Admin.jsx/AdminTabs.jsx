import React, { useState, useEffect, useMemo } from "react";

// Components
import AdminPro from "./Adminpro";
import Dashbord from "./Dashbord";
import AllView from "./AllView";
import FeaturedSection from "./FeaturedSection";
import Events from "./Events";
import Connect from "./Connect";
import Media from "./Media";
import Requests from "./Requests";
import Writter from "./Writter";
import WriteUp from "./WriteUp";
import Poem from "./Poem";
import Story from "./Story";
import Novelist from "./Novelist";
import FeaturredAuthor from "./FeaturredAuthor";
import TopAuthors from "./TopAuthors";
import YoungAuthors from "./YoungAuthors";
import GoogleForm from "./GoogleForm";
import ReaderRequset from "./ReaderRequset";
import Magazine from "./Magazine";
import AllUsers from "./Users/AllUsers";
import AddUsers from "./Users/AddUsers";
import Roles from "./Users/Roles";
import TabbedAccordion from "./Users/TabbedAccordion";
import UserQuary from "./UserQuary";
import QuaryReq from "./QuaryReq";
import AdminGraph from "./AdminGraph";
import AllData from "./AllData";
import Kavita from "./Kavita";
// import AdminProfile from "./AdminProfile";

const AdminTabs = ({ permissions = [] }) => {
  const [state, setState] = useState({
    activeTab: "AdminGraph",
    openSubMenu: "",
    sidebarCollapsed: false,
    isMobile: false,
  });

  useEffect(() => {
    const checkMobile = () => {
      setState((prevState) => ({
        ...prevState,
        isMobile: window.innerWidth <= 1024,
        sidebarCollapsed: window.innerWidth <= 1024,
      }));
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const tabs = useMemo(() => [
   {
  label: "Analytics",
  key: "AdminGraph",
  permission: "Dashbord",
  icon: "📈",
  subMenu: [
    {
      label: "Dashboard",
      key: "Dashbord",
      permission: "Dashbord",
      icon: "📊"
    }
  ]
},
    { 
      label: "Write Ups", 
      key: "Writer", 
      permission: "addWriteUp", 
      icon: "✍️",
      subMenu: [ 
        { label: "All", key: "AllData", permission: "addWriteUp", icon: "📜" }, 
        { label: "Geet", key: "Poem", permission: "addWriteUp", icon: "📜" }, 
        { label: "Kahani", key: "Story", permission: "addWriteUp", icon: "📖" }, 
        { label: "Upanyaas", key: "Novelist", permission: "addWriteUp", icon: "📚" },
        { label: "Kavita", key: "Kavita", permission: "addWriteUp", icon: "📚" },
        
      ] 
    },
    { 
      label: "Writers", 
      key: "writeUp", 
      permission: "writeUp", 
      icon: "📝",
      subMenu: [ 
        { label: "All Content", key: "writeUp", permission: "addWriteUp", icon: "🗂️" }, 
         { label: "GeetKar", key: "Poem", permission: "addWriteUp", icon: "📜" }, 
        { label: "KahaniKar", key: "Story", permission: "addWriteUp", icon: "📖" }, 
        { label: "UpanyaasKar", key: "Novelist", permission: "addWriteUp", icon: "📚" },
        { label: "KavitaKar", key: "Kavita", permission: "addWriteUp", icon: "📚" },      ] 
    },
    { 
      label: "Blogs", 
      key: "allView", 
      permission: "allView", 
      icon: "✏️",
      subMenu: [] 
    },
    { 
      label: "Featured", 
      key: "featuredSection", 
      permission: "addFeatured", 
      icon: "⭐",
      subMenu: [ 
        { label: "Popular Authors", key: "FeaturredAuthor", permission: "addFeatured", icon: "👑" }, 
        { label: "Add Featured", key: "addFeatured", permission: "addFeatured", icon: "➕" }, 
        { label: "Young Authors", key: "YoungAuthors", permission: "addFeatured", icon: "👦" } 
      ] 
    },
    { 
      label: "Media", 
      key: "media", 
      permission: "media", 
      icon: "🖼️",
      subMenu: [ 
        { label: "Media Library", key: "media", permission: "media", icon: "📚" }, 
        { label: "Upload Media", key: "addMedia", permission: "add_media", icon: "⬆️" } 
      ] 
    },
    { 
      label: "Events", 
      key: "events", 
      permission: "events", 
      icon: "📅",
      subMenu: [ 
        { label: "All Events", key: "events", permission: "events", icon: "🗓️" }, 
        { label: "Event Forms", key: "GoogleForm", permission: "events", icon: "📋" } 
      ] 
    },
    { 
      label: "Requests", 
      key: "requests", 
      permission: "requests", 
      icon: "🔔",
      subMenu: [ 
        { label: "All Requests", key: "requests", permission: "requests", icon: "📋" }, 
        { label: "Readers", key: "ReaderRequset", permission: "requests", icon: "👥" }, 
        { label: "Magazine", key: "Magazine", permission: "requests", icon: "📰" } 
      ] 
    },
   
    { 
      label: "User Queries", 
      key: "UserQuary", 
      permission: "UserQuary", 
      icon: "❓",
      subMenu: [] 
    },
    { 
      label: "Query Requests", 
      key: "QuaryReq", 
      permission: "QuaryReq", 
      icon: "📩",
      subMenu: [] 
    },
    { 
      label: "Admin Profile", 
      key: "AdminPro", 
      permission: "AdminPro", 
      icon: "👤",
      subMenu: [] 
    },
    { 
      label: "Connect", 
      key: "connect", 
      permission: "connect", 
      icon: "🔗",
      subMenu: [] 
    },
    { 
      label: "User Management", 
      key: "admin", 
      permission: "Roles", 
      icon: "👥",
      subMenu: [ 
        { label: "All Users", key: "AllUsers", permission: "Roles", icon: "👥" }, 
        { label: "Add Users", key: "TabbedAccordion", permission: "Roles", icon: "➕" }, 
        { label: "Roles & Permissions", key: "Roles", permission: "Roles", icon: "🔐" } 
      ] 
    }
  ], []);

  const hasPermission = (perm) => {
    if (!perm) return true;
    return permissions.includes(perm);
  };

  const renderTabContent = () => {
    switch (state.activeTab) {
      case "Dashbord": return <Dashbord />;
      case "AdminGraph": return <AdminGraph />;
       case "AdminPro": return <AdminPro />;
       case "allView": return <AllView />;
      case "AllData": return <AllData/>; 
      case "Kavita": return <Kavita/>; 
      case "featuredSection": return <FeaturedSection />;
      case "FeaturredAuthor": return <FeaturredAuthor />;
      case "addFeatured": return <TopAuthors />;
      case "YoungAuthors": return <YoungAuthors />;
      case "events": return <Events />;
      case "GoogleForm": return <GoogleForm />;
      case "connect": return <Connect />;
      case "media": return <Media />;
      case "addMedia": return <div className="p-6">Add Media Component</div>;
      case "requests": return <Requests />;
      case "Magazine": return <Magazine />;
      case "ReaderRequset": return <ReaderRequset />;
      case "Writer": return <Writter />;
      case "Poem": return <Poem />;
      case "Story": return <Story />;
      case "Novelist": return <Novelist />;
      case "writeUp": return <WriteUp />;
      case "addWriteUp": return <div className="p-6">Add WriteUp Component</div>;
      case "AllUsers": return <AllUsers />;
      case "TabbedAccordion": return <TabbedAccordion />;
      case "Roles": return <Roles />;
      case "UserQuary": return <UserQuary />;
      case "QuaryReq": return <QuaryReq />;
      default: return <div className="text-center py-10">Select a tab to view content</div>;
    }
  };

  const handleTabClick = (tab) => {
    if (tab.subMenu.length > 0) {
      setState((prevState) => ({
        ...prevState,
        openSubMenu: prevState.openSubMenu === tab.key ? "" : tab.key,
      }));
    } else {
      setState((prevState) => ({
        ...prevState,
        activeTab: tab.key,
        openSubMenu: "",
      }));
      if (state.isMobile) {
        setState((prevState) => ({
          ...prevState,
          sidebarCollapsed: true,
        }));
      }
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-indigo-800 text-white transition-all duration-300 ease-in-out ${state.sidebarCollapsed ? 'w-20' : 'w-64'} overflow-y-auto shadow-xl`}>
        <div className="p-4 flex items-center justify-between border-b border-indigo-700">
          {!state.sidebarCollapsed && (
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          )}
          <button
            onClick={() => setState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
            className="text-white hover:bg-indigo-700 p-2 rounded-lg"
          >
            {state.sidebarCollapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            )}
          </button>
        </div>

        <nav className="mt-4">
          {tabs.filter(tab => hasPermission(tab.permission)).map((tab) => (
            <div key={tab.key} className="mb-1">
              <button
                className={`w-full flex items-center px-4 py-3 text-sm font-medium transition-colors duration-200 ${state.activeTab === tab.key ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'}`}
                onClick={() => handleTabClick(tab)}
              >
                <span className="text-lg mr-3">{tab.icon}</span>
                {!state.sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-left">{tab.label}</span>
                    {tab.subMenu.length > 0 && (
                      <span>{state.openSubMenu === tab.key ? '⌃' : '⌄'}</span>
                    )}
                  </>
                )}
              </button>

              {tab.subMenu.length > 0 && state.openSubMenu === tab.key && !state.sidebarCollapsed && (
                <div className="bg-indigo-900 ml-2 rounded">
                  {tab.subMenu.filter(sub => hasPermission(sub.permission)).map((sub) => (
                    <button
                      key={sub.key}
                      className={`w-full flex items-center px-6 py-2 text-sm font-medium transition-colors duration-200 ${state.activeTab === sub.key ? 'bg-indigo-600 text-white' : 'text-indigo-200 hover:bg-indigo-600 hover:text-white'}`}
                      onClick={() => handleTabClick({ ...sub, subMenu: [] })}
                    >
                      <span className="text-sm mr-3">{sub.icon}</span>
                      <span>{sub.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {tabs.find(tab => tab.key === state.activeTab)?.label || 
               tabs.flatMap(tab => tab.subMenu).find(sub => sub?.key === state.activeTab)?.label || 
               "Dashboard"}
            </h2>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="flex items-center">
                <img 
                  src="https://randomuser.me/api/portraits/men/1.jpg" 
                  alt="User" 
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="ml-2 text-sm font-medium text-gray-700">Admin User</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminTabs;