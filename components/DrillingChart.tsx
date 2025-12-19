import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';
import { DrillingMetric } from '../types';

interface Props {
  data: DrillingMetric[];
}

const DrillingChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-blue-600 rounded-sm"></span>
        Depth vs. Time Curve
      </h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
                dataKey="day" 
                label={{ value: 'Days', position: 'insideBottomRight', offset: -5 }} 
                stroke="#64748b"
                tick={{fill: '#64748b'}}
            />
            {/* Inverted Y Axis for Depth */}
            <YAxis 
                reversed 
                label={{ value: 'Depth (ft)', angle: -90, position: 'insideLeft' }} 
                stroke="#64748b"
                tick={{fill: '#64748b'}}
            />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
            />
            <Line 
                type="monotone" 
                dataKey="depth" 
                stroke="#2563eb" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-slate-50 p-3 rounded text-center">
            <div className="text-xs text-slate-500 uppercase font-semibold">Avg ROP</div>
            <div className="text-xl font-bold text-slate-800">345 <span className="text-sm font-normal text-slate-500">ft/day</span></div>
        </div>
        <div className="bg-slate-50 p-3 rounded text-center">
            <div className="text-xs text-slate-500 uppercase font-semibold">Total Days</div>
            <div className="text-xl font-bold text-slate-800">{data[data.length-1].day}</div>
        </div>
      </div>
    </div>
  );
};

export default DrillingChart;
