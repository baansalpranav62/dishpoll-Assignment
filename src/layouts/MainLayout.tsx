import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Tabs } from "../components/Tabs";
import { VoteTab } from "../pages/VoteTab";
import { ResultsTab } from "../pages/ResultsTab";

type ActiveTab = "vote" | "results";

export const MainLayout = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("vote");

  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-body">
        <Tabs
          tabs={[
            { id: "vote", label: "Vote" },
            { id: "results", label: "Results" }
          ]}
          activeTab={activeTab}
          onTabChange={(tabId) => setActiveTab(tabId as ActiveTab)}
        />
        <main className="app-main">
          {activeTab === "vote" ? <VoteTab /> : <ResultsTab />}
        </main>
      </div>
    </div>
  );
};

