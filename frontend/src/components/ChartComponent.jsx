import React from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export const LineChartCard = ({ title, data, dataKeyX, dataKeyY, stroke = "#4F46E5" }) => (
  <div className="card">
    <h3 className="card-title mb-4">{title}</h3>
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey={dataKeyX} axisLine={false} tickLine={false} tick={{fill: '#64748B'}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B'}} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Line type="monotone" dataKey={dataKeyY} stroke={stroke} strokeWidth={3} dot={{r: 4, fill: stroke}} activeDot={{r: 6}} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const BarChartCard = ({ title, data, dataKeyX, dataKeyY, fill = "#06B6D4" }) => (
  <div className="card">
    <h3 className="card-title mb-4">{title}</h3>
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey={dataKeyX} axisLine={false} tickLine={false} tick={{fill: '#64748B'}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B'}} />
          <Tooltip 
            cursor={{fill: '#F8FAFC'}}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey={dataKeyY} fill={fill} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);
