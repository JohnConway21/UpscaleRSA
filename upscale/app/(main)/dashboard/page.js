import { Leaf, Flame, Trophy, TrendingUp } from "lucide-react";
import "./dashboard.css";
import { MOCK_STATS, MOCK_FRIENDS } from "@/app/lib/mockData";

export default function DashboardPage() {
  return (
    <div className="dashboard fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="greeting">Welcome back, Alex! 👋</h1>
          <p className="subtitle">Here is your recycling impact at a glance.</p>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper weight">
            <Leaf size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Recycled</h3>
            <p className="stat-value">{MOCK_STATS.totalWeight} <span>lbs</span></p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper carbon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <h3>CO₂ Saved</h3>
            <p className="stat-value">{MOCK_STATS.carbonSaved} <span>kg</span></p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper streak">
            <Flame size={24} />
          </div>
          <div className="stat-content">
            <h3>Current Streak</h3>
            <p className="stat-value">{MOCK_STATS.streakDays} <span>days</span></p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-activity glass-panel">
          <div className="section-header">
            <h2>Recent Community Activity</h2>
            <Trophy className="text-accent" size={20} />
          </div>
          
          <div className="activity-list">
            {MOCK_FRIENDS.slice(0, 3).map(friend => (
              <div key={friend.id} className="activity-item">
                <img src={friend.avatar} alt={friend.name} className="activity-avatar" />
                <div className="activity-details">
                  <h4>{friend.name}</h4>
                  <p>Recycled {friend.lastRecycled}</p>
                </div>
                <div className="activity-level">Lvl {friend.level}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="impact-card glass-panel">
          <div className="impact-content">
            <h2>Your impact equals...</h2>
            <div className="impact-highlight">
              <span className="impact-number">12</span>
              <span className="impact-text">Trees Planted</span>
            </div>
            <p className="impact-desc">Keep up the great work! Every recycled item helps the planet breathe easier.</p>
            <button className="btn-primary mt-4">Log Recyclables</button>
          </div>
        </div>
      </div>
    </div>
  );
}
