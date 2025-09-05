import React, { useEffect, useState } from "react";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import axios from "axios";

const API_URL = "http://localhost:5000/api/leads";

function App() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const res = await axios.get(API_URL);
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const addLead = async (lead) => {
    await axios.post(API_URL, lead);
    fetchLeads();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Lead Management</h1>
      <LeadForm onAddLead={addLead} />
      <LeadList leads={leads} />
    </div>
  );
}

export default App;
