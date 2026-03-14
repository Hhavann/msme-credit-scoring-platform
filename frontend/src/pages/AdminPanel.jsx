import { useEffect, useState } from "react";
import gsap from "gsap";
import { getAllApplications } from "../api/applicationService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import "./adminPanel.css";

export default function AdminPanel() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllApplications();
        setApplications(res.applications);
      } catch (err) {
        console.error("Admin data fetch failed", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (applications.length > 0) {
      gsap.from(".admin-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }
  }, [applications]);

  const filteredApplications = applications.filter(app => {
    if (filter === "ALL") return true;
    return app.status === filter;
  });

  const chartData = applications.map(app => ({
    name: app.businessName,
    score: app.score
  }));

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Admin Panel</h1>
        <div className="filter-bar">
          <button 
            className={filter === "ALL" ? "active" : ""} 
            onClick={() => setFilter("ALL")}
          >
            All Requests
          </button>
          <button 
            className={filter === "APPROVED" ? "active" : ""} 
            onClick={() => setFilter("APPROVED")}
          >
            Approved
          </button>
          <button 
            className={filter === "REJECTED" ? "active" : ""} 
            onClick={() => setFilter("REJECTED")}
          >
            Rejected
          </button>
        </div>
      </header>

      <div className="admin-grid">
        {/* Analytics Section */}
        <div className="admin-card">
          <div className="card-header">
            <h3>Score Comparison Portfolio</h3>
            <span className="badge">Real-time Data</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="score" fill="#0D226B" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Table Section */}
        <div className="admin-card">
          <div className="card-header">
            <h3>Recent Applications</h3>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Business Entity</th>
                  <th>Credit Score</th>
                  <th>Status</th>
                  <th>Submission Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map(app => (
                  <tr key={app.appId}>
                    <td className="font-bold">{app.businessName}</td>
                    <td>
                      <span className={`score-tag ${app.score > 700 ? 'high' : 'low'}`}>
                        {app.score}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill ${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}