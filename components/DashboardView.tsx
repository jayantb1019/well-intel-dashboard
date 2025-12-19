import React from 'react';
import { WellData } from '../types';
import WellHeader from './WellHeader';
import DrillingChart from './DrillingChart';
import LogsTimeline from './LogsTimeline';
import AIAnalysis from './AIAnalysis';
import { Database, AlertCircle } from 'lucide-react';

interface Props {
  wellData: WellData;
}

const DashboardView: React.FC<Props> = ({ wellData }) => {
  return (
    <div className="max-w-[1600px] mx-auto p-6">
      <WellHeader metadata={wellData.metadata} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visuals */}
        <div className="lg:col-span-8 space-y-6">
          <DrillingChart data={wellData.drillingCurve} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <LogsTimeline 
                logs={wellData.loggingRuns} 
                maxDepth={wellData.metadata.td} 
             />
             
             {/* Geology / System Card */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="w-2 h-6 bg-amber-500 rounded-sm"></span>
                    Petroleum System
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 text-sm">Source</span>
                        <span className="font-medium text-slate-800 text-sm text-right">{wellData.petroleumSystem?.sourceRock}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 text-sm">Reservoir</span>
                        <span className="font-medium text-slate-800 text-sm text-right">{wellData.petroleumSystem?.reservoir}</span>
                    </div>
                     <div className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 text-sm">Seal</span>
                        <span className="font-medium text-slate-800 text-sm text-right">{wellData.petroleumSystem?.seal}</span>
                    </div>
                    <div className="pt-2">
                        <span className="text-slate-500 text-xs uppercase font-bold mb-2 block">Shows & Indicators</span>
                        <ul className="space-y-2">
                            {wellData.petroleumSystem?.shows.map((show, i) => (
                                <li key={i} className="flex gap-2 items-start text-sm text-slate-700 bg-amber-50 p-2 rounded">
                                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0"></div>
                                    {show}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: AI & Logs Table */}
        <div className="lg:col-span-4 space-y-6">
           <AIAnalysis wellData={wellData} />
           
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[500px]">
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        <Database size={16} className="text-slate-500"/> Daily Logs
                    </h3>
                    <span className="text-xs bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">
                        {wellData.dailyLogs.length} Entries
                    </span>
                </div>
                <div className="overflow-y-auto custom-scrollbar p-0">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
                            <tr>
                                <th className="p-3 font-semibold text-slate-600 text-xs uppercase">Date</th>
                                <th className="p-3 font-semibold text-slate-600 text-xs uppercase">Depth</th>
                                <th className="p-3 font-semibold text-slate-600 text-xs uppercase">Activity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {wellData.dailyLogs.map((log, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="p-3 text-slate-500 whitespace-nowrap">{log.date}</td>
                                    <td className="p-3 font-mono text-slate-700">{log.depthEnd} ft</td>
                                    <td className="p-3">
                                        <div className="font-medium text-slate-800">{log.activity}</div>
                                        <div className="text-xs text-slate-500 line-clamp-2" title={log.remarks}>{log.remarks}</div>
                                        {log.npt > 0 && (
                                            <div className="mt-1 inline-flex items-center gap-1 text-xs text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                                                <AlertCircle size={10} /> NPT: {log.npt}h
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
