
"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const data = [
  { name: "Mon", bakery: 4000, dining: 2400, games: 1200 },
  { name: "Tue", bakery: 3000, dining: 1398, games: 2100 },
  { name: "Wed", bakery: 2000, dining: 9800, games: 2290 },
  { name: "Thu", bakery: 2780, dining: 3908, games: 2000 },
  { name: "Fri", bakery: 1890, dining: 4800, games: 2181 },
  { name: "Sat", bakery: 2390, dining: 3800, games: 2500 },
  { name: "Sun", bakery: 3490, dining: 4300, games: 2100 },
];

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorBakery" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorDining" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
          tickFormatter={(value) => `₦${value/1000}k`}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
          itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
          labelStyle={{ color: '#94a3b8', fontSize: '10px', marginBottom: '4px' }}
        />
        <Area 
          type="monotone" 
          dataKey="bakery" 
          stroke="hsl(var(--primary))" 
          fillOpacity={1} 
          fill="url(#colorBakery)" 
          strokeWidth={3}
          activeDot={{ r: 6, fill: 'hsl(var(--primary))', strokeWidth: 2, stroke: '#0f172a' }}
        />
        <Area 
          type="monotone" 
          dataKey="dining" 
          stroke="hsl(var(--accent))" 
          fillOpacity={1} 
          fill="url(#colorDining)" 
          strokeWidth={3}
          activeDot={{ r: 6, fill: 'hsl(var(--accent))', strokeWidth: 2, stroke: '#0f172a' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
