import { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
} from 'recharts';

export default function Dashboard({ api }) {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        api.fetchStats().then(setStats);
    }, []);

    if (!stats) {
        return (
            <div className="dashboard">
                <div className="empty-state">
                    <div className="empty-state-icon">⏳</div>
                    <h3>Loading dashboard...</h3>
                </div>
            </div>
        );
    }

    const statCards = [
        { label: 'Total Tasks', value: stats.total, icon: '📋', trend: '+3 this week', className: 'purple' },
        { label: 'Completed', value: stats.completed, icon: '✅', trend: `${Math.round((stats.completed / stats.total) * 100)}% done`, className: 'green' },
        { label: 'In Progress', value: stats.inProgress, icon: '🔄', trend: 'Active now', className: 'amber' },
        { label: 'High Priority', value: stats.highPriority, icon: '🔥', trend: 'Needs attention', className: 'pink' },
    ];

    const COLORS = stats.byPriority.map(p => p.color);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Good evening, <span className="greeting-accent">Prashant</span> 👋</h2>
                <p>Here's what's happening with your projects today.</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                {statCards.map((card, i) => (
                    <div key={i} className={`stat-card ${card.className}`}>
                        <div className="stat-card-header">
                            <div className="stat-card-icon">{card.icon}</div>
                            <span className="stat-card-trend">{card.trend}</span>
                        </div>
                        <div className="stat-card-value">{card.value}</div>
                        <div className="stat-card-label">{card.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>📊 Tasks by Column</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={stats.byColumn} barSize={40}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis
                                dataKey="name"
                                tick={{ fill: '#9b9bc0', fontSize: 12 }}
                                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                            />
                            <YAxis
                                tick={{ fill: '#9b9bc0', fontSize: 12 }}
                                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: '#1a1a3e',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '10px',
                                    color: '#e8e8ff',
                                    fontSize: '13px',
                                }}
                            />
                            <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                                {stats.byColumn.map((entry, idx) => (
                                    <Cell key={idx} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>🎯 Priority Breakdown</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                            <Pie
                                data={stats.byPriority}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={90}
                                paddingAngle={5}
                                dataKey="count"
                            >
                                {stats.byPriority.map((entry, idx) => (
                                    <Cell key={idx} fill={COLORS[idx]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    background: '#1a1a3e',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '10px',
                                    color: '#e8e8ff',
                                    fontSize: '13px',
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '8px' }}>
                        {stats.byPriority.map((p, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#9b9bc0' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                                {p.name} ({p.count})
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="activity-card">
                <h3>⚡ Recent Activity</h3>
                {stats.recentActivity.map(item => (
                    <div key={item.id} className="activity-item">
                        <div className="activity-avatar">{item.assignee.avatar}</div>
                        <div className="activity-info">
                            <h4>{item.title}</h4>
                            <p>{item.assignee.name} · {item.column}</p>
                        </div>
                        <div className="activity-meta">
                            <div
                                className="priority-dot"
                                style={{
                                    background: item.priority === 'high' ? '#ef4444' : item.priority === 'medium' ? '#f59e0b' : '#10b981',
                                    boxShadow: `0 0 6px ${item.priority === 'high' ? '#ef4444' : item.priority === 'medium' ? '#f59e0b' : '#10b981'}`
                                }}
                            />
                            <div className="date">{item.createdAt}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
