
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { EEGDataPoint } from '../types';

interface DataVisualizerProps {
  data: EEGDataPoint[];
  isConnected: boolean;
}

const DataVisualizer: React.FC<DataVisualizerProps> = ({ data, isConnected }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <i className="fas fa-wave-square text-emerald-400"></i>
          Raw EEG Feed (Live)
        </h3>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          REAL-TIME
        </div>
      </div>

      <div className="h-[300px] w-full relative">
        {!isConnected && (
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-4">
            <i className="fas fa-plug text-4xl text-slate-700 mb-4"></i>
            <h4 className="text-lg font-semibold text-slate-400">Disconnected</h4>
            <p className="text-slate-600 max-w-xs">Connect a headset to begin streaming brainwave activity.</p>
          </div>
        )}
        
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" hide />
            <YAxis 
              domain={[0, 100]} 
              stroke="#475569" 
              fontSize={12} 
              tickFormatter={(val) => `${val}μV`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#10b981" 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-4 gap-2 mt-4">
        {['Alpha', 'Beta', 'Gamma', 'Theta'].map((band) => (
          <div key={band} className="bg-slate-800 p-2 rounded flex justify-between items-center">
            <span className="text-[10px] text-slate-500 uppercase font-bold">{band}</span>
            <span className="text-xs font-mono text-emerald-400">{(Math.random() * 10 + 5).toFixed(1)}Hz</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataVisualizer;
