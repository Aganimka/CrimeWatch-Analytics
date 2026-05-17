
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ICrime } from '../models/Crime';

interface AnalyticsProps {
  crimes: ICrime[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Analytics: React.FC<AnalyticsProps> = ({ crimes }) => {
  const typeData = useMemo(() => {
    const counts: Record<string, number> = {};
    crimes.forEach(c => {
      counts[c.type] = (counts[c.type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [crimes]);

  const severityData = useMemo(() => {
    const counts: Record<string, number> = { low: 0, medium: 0, high: 0 };
    crimes.forEach(c => {
      counts[c.severity]++;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [crimes]);

  return (
    <div className="analytics">
      <div className="analytics__item card card--padding">
        <h3 className="card__title">Crime Types Distribution</h3>
        <div style={{ height: '250px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4a5568" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="analytics__item card card--padding">
        <h3 className="card__title">Severity Level</h3>
        <div style={{ height: '250px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {severityData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
