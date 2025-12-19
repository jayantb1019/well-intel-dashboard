import React, { useState } from 'react';
import { CloudUpload, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const UploadView: React.FC<Props> = ({ onComplete }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleProcess = () => {
    setIsProcessing(true);
    // Simulate parsing delay
    setTimeout(() => {
        setIsProcessing(false);
        onComplete();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto pt-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Well Completion Intelligence</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transform unstructured WCR PDFs into structured subsurface intelligence. 
            Automated parsing, drilling metrics, and geological context.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Drop Zone */}
        <div className="p-10 text-center border-b border-slate-100 bg-slate-50/50">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CloudUpload size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Upload Well Completion Reports</h3>
            <p className="text-slate-500 mb-8">Drag and drop PDFs here, or click to browse</p>
            
            <input 
                type="file" 
                multiple 
                accept=".pdf" 
                onChange={handleFileChange}
                className="hidden" 
                id="file-upload" 
            />
            <label 
                htmlFor="file-upload" 
                className="inline-flex items-center gap-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 rounded-lg font-medium cursor-pointer transition-colors shadow-sm"
            >
                <FileText size={18} /> Select Files
            </label>
        </div>

        {/* File List or Demo CTA */}
        <div className="p-8">
            {files.length > 0 ? (
                <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900">Queued for Ingestion</h4>
                    {files.map((f, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                            <div className="flex items-center gap-3">
                                <FileText className="text-slate-400" size={20} />
                                <span className="text-sm font-medium text-slate-700">{f.name}</span>
                                <span className="text-xs text-slate-400">({(f.size / 1024 / 1024).toFixed(2)} MB)</span>
                            </div>
                            {isProcessing ? (
                                <div className="text-blue-600 text-xs font-bold animate-pulse">PARSING...</div>
                            ) : (
                                <div className="text-slate-400 text-xs">Ready</div>
                            )}
                        </div>
                    ))}
                    <button 
                        onClick={handleProcess}
                        disabled={isProcessing}
                        className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        {isProcessing ? 'Extracting Data...' : 'Start Pipeline'} <ArrowRight size={18} />
                    </button>
                </div>
            ) : (
                <div className="text-center">
                    <p className="text-slate-400 text-sm mb-6">Don't have a standardized WCR PDF handy?</p>
                    <button 
                        onClick={handleProcess}
                        className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 mx-auto shadow-lg shadow-indigo-200"
                    >
                         Load Demo Data <CheckCircle2 size={18} />
                    </button>
                </div>
            )}
        </div>
      </div>
      
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center text-slate-600">
         <div>
            <div className="font-bold text-slate-900 mb-1">OCR & Parsing</div>
            <p className="text-sm">Extracts tables and narratives from scanned PDFs.</p>
         </div>
         <div>
            <div className="font-bold text-slate-900 mb-1">Drilling Metrics</div>
            <p className="text-sm">Auto-calculates Days/10k ft and NPT.</p>
         </div>
         <div>
            <div className="font-bold text-slate-900 mb-1">Contextual AI</div>
            <p className="text-sm">Summarizes geology and operational risks.</p>
         </div>
      </div>
    </div>
  );
};

export default UploadView;