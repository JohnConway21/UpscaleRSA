"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { MOCK_STATS } from "@/app/lib/mockData";
import "./statistics.css";
import { Award, Package } from "lucide-react";

export default function StatisticsPage() {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip glass-panel">
          <p className="tooltip-label">{payload[0].name}</p>
          <p className="tooltip-value">{payload[0].value}% of total</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="statistics fade-in">
      <header className="stats-header">
        <h1>Your Impact Stats</h1>
        <p>Detailed breakdown of your recycling journey.</p>
      </header>

      <div className="summary-cards">
        <div className="stat-highlight glass-panel">
          <div className="highlight-icon">
            <Package size={28} />
          </div>
          <div className="highlight-info">
            <p className="label">All Time Weight</p>
            <h3>{MOCK_STATS.totalWeight} lbs</h3>
          </div>
        </div>
        
        <div className="stat-highlight glass-panel">
          <div className="highlight-icon green">
            <Award size={28} />
          </div>
          <div className="highlight-info">
            <p className="label">Top Material</p>
            <h3>Plastic (45%)</h3>
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card glass-panel">
          <div className="card-header">
            <h2>Material Breakdown</h2>
            <p>What you&#39;ve recycled so far</p>
          </div>
          
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={MOCK_STATS.breakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={100}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {MOCK_STATS.breakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  formatter={(value) => <span style={{ color: '#e2f0e6', fontWeight: 500 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="stats-list glass-panel">
          <div className="card-header">
            <h2>Material Log</h2>
            <p>History by category</p>
          </div>
          
          <div className="materials-list">
            {MOCK_STATS.breakdown.map((item, index) => (
              <div key={index} className="material-item">
                <div className="material-ident">
                  <div className="color-dot" style={{ backgroundColor: item.fill }}></div>
                  <span className="material-name">{item.name}</span>
                </div>
                <div className="material-percent">
                  {item.value}%
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${item.value}%`, backgroundColor: item.fill }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
