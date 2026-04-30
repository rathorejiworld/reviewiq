import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import { useState } from "react";

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <Layout activeSection={activeSection} onSectionChange={setActiveSection}>
      <Dashboard
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
    </Layout>
  );
}
