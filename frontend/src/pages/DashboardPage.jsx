import React from 'react';
import MetricCard from '../components/MetricCard';
import { LineChartCard, BarChartCard } from '../components/ChartComponent';
import { DollarSign, CreditCard, TrendingUp, HandCoins } from 'lucide-react';

const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 4500 },
  { name: 'Mar', revenue: 5200 },
  { name: 'Apr', revenue: 4800 },
  { name: 'May', revenue: 6100 },
  { name: 'Jun', revenue: 7000 },
];

const transactionData = [
  { name: 'Jan', count: 120 },
  { name: 'Feb', count: 135 },
  { name: 'Mar', count: 180 },
  { name: 'Apr', count: 160 },
  { name: 'May', count: 210 },
  { name: 'Jun', count: 250 },
];

const DashboardPage = () => {
  return (
    <div className="py-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-h2 font-bold mb-2">Financial Overview</h1>
          <p className="text-muted">Track your business performance and transaction history.</p>
        </div>
        <button className="btn btn-primary">Export Report</button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard 
          title="Total Revenue" 
          value="$31,600" 
          trend={12.5} 
          trendLabel="vs last month" 
          icon={DollarSign} 
        />
        <MetricCard 
          title="Avg Transaction" 
          value="$45" 
          trend={2.1} 
          trendLabel="vs last month" 
          icon={CreditCard} 
        />
        <MetricCard 
          title="Monthly Growth" 
          value="14.7%" 
          trend={5.2} 
          trendLabel="vs last month" 
          icon={TrendingUp} 
        />
        <MetricCard 
          title="Cash Flow" 
          value="$8,400" 
          trend={-1.4} 
          trendLabel="vs last month" 
          icon={HandCoins} 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <LineChartCard 
          title="Revenue Trend (6 Months)" 
          data={revenueData} 
          dataKeyX="name" 
          dataKeyY="revenue" 
          stroke="var(--color-primary)"
        />
        <BarChartCard 
          title="Transaction Frequency" 
          data={transactionData} 
          dataKeyX="name" 
          dataKeyY="count" 
          fill="var(--color-secondary)"
        />
      </div>

      {/* Recent Transactions Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Transactions</h3>
          <button className="btn btn-secondary text-sm px-3 py-1">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-color-border text-muted text-sm">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Description</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium text-right">Amount</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { date: 'Oct 24, 2026', desc: 'Stripe Payout', cat: 'Income', amount: '+$1,240.00', status: 'Completed', type: 'success' },
                { date: 'Oct 23, 2026', desc: 'AWS Hosting', cat: 'Software', amount: '-$120.00', status: 'Completed', type: 'muted' },
                { date: 'Oct 21, 2026', desc: 'Client Invoice #1024', cat: 'Income', amount: '+$850.00', status: 'Pending', type: 'warning' },
                { date: 'Oct 19, 2026', desc: 'Office Supplies', cat: 'Expenses', amount: '-$45.00', status: 'Completed', type: 'muted' },
              ].map((tx, i) => (
                <tr key={i} className="border-b border-color-border last:border-0 hover:bg-background transition-colors">
                  <td className="py-4">{tx.date}</td>
                  <td className="py-4 font-medium">{tx.desc}</td>
                  <td className="py-4">{tx.cat}</td>
                  <td className={`py-4 text-right font-medium ${tx.type === 'success' ? 'text-success' : ''}`}>{tx.amount}</td>
                  <td className="py-4 text-right">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium 
                      ${tx.status === 'Completed' ? 'bg-[#10B98120] text-success' : 'bg-[#F59E0B20] text-warning'}
                    `}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
