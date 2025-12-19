import React from 'react';
import { WellMetadata } from '../types';
import { MapPin, Activity, Calendar, Droplets } from 'lucide-react';

interface Props {
  metadata: WellMetadata;
}

const WellHeader: React.FC<Props> = ({ metadata }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wide">
              {metadata.status}
            </span>
            <span className="text-slate-500 text-sm font-medium tracking-wide uppercase">
              {metadata.operator}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{metadata.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-slate-600 text-sm">
            <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>{metadata.field}</span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-slate-300 rounded-full"></div>
            <div className="flex items-center gap-1">
                <span className="font-semibold text-slate-700">TD:</span> {metadata.td.toLocaleString()} ft
            </div>
          </div>
        </div>
        
        <div className="flex gap-4">
            <div className="text-right hidden md:block">
                <p className="text-xs text-slate-500 uppercase">Spud Date</p>
                <p className="font-medium text-slate-900">{metadata.spudDate}</p>
            </div>
            <div className="text-right hidden md:block">
                <p className="text-xs text-slate-500 uppercase">Comp. Date</p>
                <p className="font-medium text-slate-900">{metadata.completionDate}</p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
         <div className="p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1">
                <MapPin size={14} /> Basin Context
            </div>
            <div className="text-slate-900 font-semibold truncate" title={metadata.basin}>{metadata.basin}</div>
            <div className="text-slate-500 text-xs">{metadata.basinType}</div>
         </div>
         <div className="p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1">
                <Activity size={14} /> Target
            </div>
            <div className="text-slate-900 font-semibold truncate">{metadata.targetFormation}</div>
            <div className="text-slate-500 text-xs">Primary Reservoir</div>
         </div>
         <div className="p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 text-slate-500 text-xs uppercase font-bold mb-1">
                <Droplets size={14} /> Water Depth
            </div>
            <div className="text-slate-900 font-semibold">{metadata.waterDepth} ft</div>
            <div className="text-slate-500 text-xs">Offshore</div>
         </div>
         <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
            <div className="flex items-center gap-2 text-emerald-700 text-xs uppercase font-bold mb-1">
                <Calendar size={14} /> Efficiency
            </div>
            {/* Simple calculation for demo */}
            <div className="text-emerald-900 font-semibold">{(metadata.td / 42 / 1000 * 10).toFixed(1)} days</div>
            <div className="text-emerald-700 text-xs">per 10k ft</div>
         </div>
      </div>
    </div>
  );
};

export default WellHeader;
