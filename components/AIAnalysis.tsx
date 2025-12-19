import React, { useState } from 'react';
import { WellData } from '../types';
import { generateWellSummary, chatWithWell } from '../services/geminiService';
import { Sparkles, Send, MessageSquare, FileText, Loader2, AlertTriangle } from 'lucide-react';

interface Props {
  wellData: WellData;
}

const AIAnalysis: React.FC<Props> = ({ wellData }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'summary' | 'chat'>('summary');
  
  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  const handleGenerateSummary = async () => {
    setLoading(true);
    const result = await generateWellSummary(wellData);
    setSummary(result);
    setLoading(false);
  };

  const handleChat = async () => {
    if(!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatLoading(true);

    // Use current state + new message logic is handled by passing strict history
    // Note: The service expects "history" to be the CONTEXT (past messages).
    // The current question is passed as 'question'.
    const contextHistory = chatHistory.map(m => `${m.role}: ${m.text}`);
    const answer = await chatWithWell(wellData, userMsg, contextHistory);
    
    setChatHistory(prev => [...prev, { role: 'ai', text: answer }]);
    setChatLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden flex flex-col min-h-[500px] h-full">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
                <Sparkles size={20} className="text-yellow-300" />
                <h3 className="font-bold text-lg">Well Intelligence AI</h3>
            </div>
            <p className="text-indigo-100 text-sm opacity-90">Powered by Gemini 2.5 Flash</p>
            
            <div className="flex gap-2 mt-4">
                <button 
                    onClick={() => setActiveTab('summary')}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${activeTab === 'summary' ? 'bg-white text-indigo-700' : 'bg-indigo-700/50 text-indigo-200 hover:bg-indigo-700'}`}
                >
                    <div className="flex items-center justify-center gap-2"><FileText size={14} /> WCR Summary</div>
                </button>
                <button 
                    onClick={() => setActiveTab('chat')}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${activeTab === 'chat' ? 'bg-white text-indigo-700' : 'bg-indigo-700/50 text-indigo-200 hover:bg-indigo-700'}`}
                >
                    <div className="flex items-center justify-center gap-2"><MessageSquare size={14} /> Copilot</div>
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 overflow-y-auto custom-scrollbar bg-slate-50">
            {activeTab === 'summary' && (
                <div className="space-y-4">
                    {!summary ? (
                        <div className="text-center py-10">
                            <div className="bg-indigo-50 inline-flex p-4 rounded-full mb-4 text-indigo-600">
                                <FileText size={32} />
                            </div>
                            <p className="text-slate-600 mb-4">Generate an executive summary from the parsed PDF data.</p>
                            <button 
                                onClick={handleGenerateSummary}
                                disabled={loading}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center gap-2 mx-auto"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                                {loading ? 'Analyzing Well Data...' : 'Generate Summary'}
                            </button>
                        </div>
                    ) : (
                        <div className="prose prose-sm max-w-none text-slate-700">
                             <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200">
                                <span className="text-xs font-bold text-slate-400 uppercase">AI Generated Report</span>
                                <button onClick={() => setSummary(null)} className="text-indigo-600 text-xs hover:underline">Reset</button>
                             </div>
                             <div className="whitespace-pre-line">{summary}</div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'chat' && (
                <div className="flex flex-col h-[400px]">
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                        {chatHistory.length === 0 && (
                            <div className="text-center text-slate-400 text-sm mt-10">
                                <p>Ask about NPT, drilling hazards, or reservoir quality.</p>
                                <p className="mt-2 text-xs">Try: "What were the main drilling risks?"</p>
                            </div>
                        )}
                        {chatHistory.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {chatLoading && (
                             <div className="flex justify-start">
                                <div className="bg-white border border-slate-200 p-3 rounded-xl rounded-tl-none shadow-sm">
                                    <Loader2 className="animate-spin text-indigo-500" size={16} />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="relative">
                        <input 
                            type="text" 
                            className="w-full bg-white border border-slate-300 rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            placeholder="Ask about this well..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                        />
                        <button 
                            onClick={handleChat}
                            disabled={!chatInput.trim() || chatLoading}
                            className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
        
        {/* Footer Warning */}
        <div className="bg-orange-50 p-2 text-xs text-orange-800 border-t border-orange-100 flex items-center justify-center gap-2">
            <AlertTriangle size={12} />
            AI output requires human verification.
        </div>
    </div>
  );
};

export default AIAnalysis;