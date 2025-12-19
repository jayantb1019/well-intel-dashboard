import React from 'react';
import { LoggingRun } from '../types';
import { Layers } from 'lucide-react';

interface Props {
  logs: LoggingRun[];
  maxDepth: number;
}

const LogsTimeline: React.FC<Props> = ({ logs, maxDepth }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-purple-600 rounded-sm"></span>
        Data Acquisition (Logging)
      </h3>
      
      <div className="relative border-l-2 border-slate-200 ml-2 space-y-6 py-2">
        {logs.map((run, idx) => {
            // Calculate height percentage relative to total depth (simplified for visual)
            const heightPct = ((run.intervalBottom - run.intervalTop) / maxDepth) * 100;
            
            return (
                <div key={idx} className="relative pl-6 group">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-100 border-2 border-purple-500"></div>
                    
                    <div className="flex justify-between items-start mb-1">
                        <div>
                            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                                Run #{run.runNumber}
                            </span>
                            <span className="text-xs text-slate-500 ml-2">{run.date}</span>
                        </div>
                        <span className="text-xs font-mono text-slate-600">
                            {run.intervalTop} - {run.intervalBottom} ft
                        </span>
                    </div>
                    
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 group-hover:border-purple-200 transition-colors">
                        <div className="flex flex-wrap gap-2">
                            {run.tools.map((tool, tIdx) => (
                                <span key={tIdx} className="text-xs font-medium text-slate-700 bg-white px-2 py-1 rounded shadow-sm border border-slate-200">
                                    {tool}
                                </span>
                            ))}
                        </div>
                        <div className="mt-2 text-xs text-slate-400 flex items-center gap-1">
                           <Layers size={12} /> {run.vendor}
                        </div>
                    </div>
                </div>
            )
        })}
      </div>
      
      {/* Visual Depth Bar */}
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="text-xs font-bold text-slate-400 uppercase mb-2">Coverage Gap Analysis</div>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden relative flex">
             {logs.map((run, idx) => {
                const widthPct = ((run.intervalBottom - run.intervalTop) / maxDepth) * 100;
                const leftPct = (run.intervalTop / maxDepth) * 100;
                return (
                    <div 
                        key={idx}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                        className="absolute h-full bg-purple-400 opacity-70 border-r border-white"
                        title={`Run ${run.runNumber}`}
                    ></div>
                )
             })}
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-1 font-mono">
            <span>0 ft</span>
            <span>{maxDepth} ft</span>
        </div>
      </div>
    </div>
  );
};

export default LogsTimeline;
