import React, { useState } from 'react';
import { Search, Filter, SortAsc } from 'lucide-react';

const mockApplications = [
  { id: 'APP-1024', name: 'Acme Corp', industry: 'Tech', score: 742, status: 'Approved', date: '2026-10-24', amount: '$25,000' },
  { id: 'APP-1025', name: 'Global Retail', industry: 'Retail', score: 610, status: 'Pending Review', date: '2026-10-23', amount: '$50,000' },
  { id: 'APP-1026', name: 'Nexus Services', industry: 'Services', score: 820, status: 'Approved', date: '2026-10-21', amount: '$15,000' },
  { id: 'APP-1027', name: 'Alpha Manufacturing', industry: 'Manufacturing', score: 450, status: 'Declined', date: '2026-10-20', amount: '$100,000' },
  { id: 'APP-1028', name: 'Bright Ideas LLC', industry: 'Tech', score: 680, status: 'Pending Review', date: '2026-10-19', amount: '$35,000' },
];

const AdminPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredApps = mockApplications.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-6 h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-h2 font-bold mb-2">Admin Panel</h1>
          <p className="text-muted">Manage and review MSME loan applications.</p>
        </div>
      </div>

      <div className="card flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by ID or Business Name..." 
              className="form-input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="btn btn-secondary flex items-center gap-2">
              <Filter size={16} /> Filter
            </button>
            <button className="btn btn-secondary flex items-center gap-2">
              <SortAsc size={16} /> Sort
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-background border-y border-color-border text-xs uppercase tracking-wider text-muted font-semibold">
                <th className="py-3 px-4">Application ID</th>
                <th className="py-3 px-4">Business Name</th>
                <th className="py-3 px-4">Industry</th>
                <th className="py-3 px-4">Alt Score</th>
                <th className="py-3 px-4">Requested</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-text divide-y divide-color-border">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-background transition-colors">
                  <td className="py-4 px-4 font-medium text-primary">{app.id}</td>
                  <td className="py-4 px-4 font-medium">{app.name}</td>
                  <td className="py-4 px-4 text-muted">{app.industry}</td>
                  <td className="py-4 px-4 font-semibold">{app.score}</td>
                  <td className="py-4 px-4">{app.amount}</td>
                  <td className="py-4 px-4 text-muted">{app.date}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium 
                      ${app.status === 'Approved' ? 'bg-[#10B98120] text-success' : 
                        app.status === 'Declined' ? 'bg-[#EF444420] text-danger' : 
                        'bg-[#F59E0B20] text-warning'}
                    `}>
                      {app.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="text-primary font-medium hover:underline text-sm">Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredApps.length === 0 && (
            <div className="text-center py-12 text-muted">
              No applications found matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
