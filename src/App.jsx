import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatPanel from "./components/ChatPanel";
import ChartPanel from "./components/ChartPanel";
import Background3D from "./components/Background3D";
import Loader from "./components/Loader";
import DashboardPanel from "./components/DashboardPanel";
import ActivityOverview from "./components/ActivityOverview";
import ParticipantInsights from "./components/ParticipantInsights";
import FocusGroupInsights from "./components/FocusGroupInsights";
import CommunitySummary from "./components/CommunitySummary";
import AddParticipantForm from "./components/AddParticipantForm";
import DashboardToolbar from "./components/DashboardToolbar";
import DataExportPanel from "./components/DataExportPanel";
import toast from "react-hot-toast";

function App() {
  const [loaded, setLoaded] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ✅ Dashboard filters
  const [filters, setFilters] = useState({
    activityType: "",
    sentiment: "",
    from: "",
    to: "",
  });

  // ✅ Global dashboard refresh trigger
  const handleGlobalRefresh = () => {
    toast.success("Dashboard refreshed!");
    window.dispatchEvent(new Event("refreshDashboard"));
  };

  return (
    <>
      {!loaded && <Loader onFinish={() => setLoaded(true)} />}

      {loaded && (
        <div className="relative min-h-screen text-white overflow-hidden">
          {/* ✅ 3D Background */}
          <Background3D />

          {/* ✅ Layout Container */}
          <div className="flex min-h-screen relative">
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            {/* Main Section */}
            <div
              className={`flex-1 flex flex-col transition-all duration-300 ${
                isSidebarOpen ? "md:ml-60" : "ml-0"
              }`}
            >
              {/* Header */}
              <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

              {/* ✅ Dashboard Content */}
              <main className="flex-1 mt-16 p-6 sm:p-8 md:p-10 overflow-y-auto space-y-8 bg-gradient-to-br from-[#0a051a] via-[#120b2e] to-[#1a1040]">
                {/* Toolbar */}
                <DashboardToolbar
                  filters={filters}
                  setFilters={setFilters}
                  onRefresh={handleGlobalRefresh}
                />

                {/* Hero Panels */}
                <section className="space-y-6">
                  <ChatPanel />
                  <ChartPanel />
                </section>

                {/* Analytics Panels */}
                <section className="space-y-8">
                  <DashboardPanel />
                  <ActivityOverview filters={filters} />
                  <FocusGroupInsights filters={filters} />
                  <CommunitySummary />
                  <ParticipantInsights />
                  <AddParticipantForm />
                  <DataExportPanel />
                </section>

                {/* ✅ Footer */}
                <footer className="text-center text-gray-500 text-sm py-8 border-t border-white/10">
                  © {new Date().getFullYear()} Community Health & Arts Dashboard
                </footer>
              </main>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;