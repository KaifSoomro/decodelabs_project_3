import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import GlassCard from './GlassCard';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <GlassCard 
        style={{ 
          padding: '10px 14px', 
          border: '1px solid var(--glass-border-hover)',
          borderRadius: '12px',
          background: 'var(--glass-bg)',
          fontSize: '0.85rem'
        }}
      >
        <p style={{ fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>{label}</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: entry.color || 'var(--text-main)' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }}></span>
            <span>{entry.name}: {entry.value}</span>
          </div>
        ))}
      </GlassCard>
    );
  }
  return null;
};

const AnalyticsPanel = ({ data }) => {
  const { theme } = useTheme();
  
  if (!data) return null;

  const { summary, byPriority, byCategory, completionTrend } = data;

  const PRIORITY_COLORS = {
    Low: '#10b981', 
    Medium: '#f59e0b', 
    High: '#ef4444' 
  };

  const CATEGORY_COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f59e0b', '#ec4899', '#6b7280'];

  const gridStrokeColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)';
  const labelColor = theme === 'dark' ? '#94a3b8' : '#64748b';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <GlassCard style={{ padding: '20px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Tasks</h4>
          <p style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '8px', fontFamily: 'var(--font-heading)' }} className="accent-text">
            {summary.total}
          </p>
        </GlassCard>
        
        <GlassCard style={{ padding: '20px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Completed</h4>
          <p style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '8px', fontFamily: 'var(--font-heading)', color: 'var(--priority-low)' }}>
            {summary.completed}
          </p>
        </GlassCard>
        
        <GlassCard style={{ padding: '20px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending</h4>
          <p style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '8px', fontFamily: 'var(--font-heading)', color: 'var(--priority-medium)' }}>
            {summary.pending}
          </p>
        </GlassCard>
        
        <GlassCard style={{ padding: '20px', textAlign: 'center' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Completion Rate</h4>
          <p style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '8px', fontFamily: 'var(--font-heading)', color: 'var(--accent)' }}>
            {summary.completionRate}%
          </p>
        </GlassCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        
        <GlassCard style={{ padding: '24px', gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>Activity Trend (Last 7 Days)</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={completionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--priority-low)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--priority-low)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
                <XAxis dataKey="date" stroke={labelColor} fontSize={11} tickLine={false} />
                <YAxis stroke={labelColor} fontSize={11} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="created" name="Tasks Created" stroke="var(--accent)" strokeWidth={2} fillOpacity={1} fill="url(#colorCreated)" />
                <Area type="monotone" dataKey="completed" name="Tasks Completed" stroke="var(--priority-low)" strokeWidth={2} fillOpacity={1} fill="url(#colorCompleted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>Task Priority</h3>
          {summary.total === 0 ? (
            <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              No tasks available
            </div>
          ) : (
            <div style={{ width: '100%', height: 250, position: 'relative' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={byPriority.filter(item => item.value > 0)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {byPriority.filter(item => item.value > 0).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name] || 'var(--accent)'} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', position: 'absolute', bottom: 0, left: 0, right: 0, fontSize: '0.8rem' }}>
                {byPriority.map((entry, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: PRIORITY_COLORS[entry.name] }}></span>
                    <span style={{ color: 'var(--text-muted)' }}>{entry.name} ({entry.value})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </GlassCard>

        <GlassCard style={{ padding: '24px', gridColumn: 'span 3' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>Tasks by Category</h3>
          {byCategory.length === 0 ? (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              No categories available
            </div>
          ) : (
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={byCategory} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} horizontal={false} />
                  <XAxis type="number" stroke={labelColor} fontSize={11} tickLine={false} allowDecimals={false} />
                  <YAxis dataKey="name" type="category" stroke={labelColor} fontSize={11} tickLine={false} width={80} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="Total Tasks" radius={[0, 8, 8, 0]} barSize={18}>
                    {byCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlassCard>

      </div>
    </div>
  );
};

export default AnalyticsPanel;
