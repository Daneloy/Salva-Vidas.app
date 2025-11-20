import React, { useState } from 'react';
import { Header } from './components/Header';
import { EmergencyDialer } from './components/EmergencyDialer';
import { ProtocolViewer } from './components/ProtocolViewer';
import { AIAssistant } from './components/AIAssistant';
import { ShareModal } from './components/ShareModal';
import { PROTOCOLS } from './constants';
import { ViewState, ProtocolType, ProtocolData } from './types';
import { HeartPulse, Wind, Droplets, Flame, Activity, Disc, ShieldAlert, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolData | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
    if (newView !== ViewState.PROTOCOL_DETAIL) {
      setSelectedProtocol(null);
    }
  };

  const openProtocol = (type: ProtocolType) => {
    setSelectedProtocol(PROTOCOLS[type]);
    setView(ViewState.PROTOCOL_DETAIL);
  };

  // Helper to render icon dynamically
  const renderIcon = (iconName: string, className: string) => {
     const IconMap: Record<string, React.ElementType> = {
      HeartPulse, Wind, Droplets, Flame, Activity, Disc, ShieldAlert
    };
    const Icon = IconMap[iconName] || Activity;
    return <Icon className={className} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header 
        onNavigate={handleNavigate} 
        currentView={view} 
        onShare={() => setIsShareModalOpen(true)}
      />

      <main className="flex-1 max-w-3xl w-full mx-auto p-4 pb-24">
        
        {view === ViewState.HOME && (
          <div className="space-y-6 animate-fade-in">
            {/* Emergency CTA */}
            <div className="bg-red-600 rounded-2xl p-6 text-white shadow-lg shadow-red-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Emergência Agora?</h2>
                  <p className="text-red-100 text-sm mb-4">Disque rapidamente para o serviço correto.</p>
                </div>
                <div className="bg-white/20 p-2 rounded-lg animate-pulse">
                  <ShieldAlert className="w-8 h-8" />
                </div>
              </div>
              <button 
                onClick={() => handleNavigate(ViewState.NUMBERS)}
                className="w-full bg-white text-red-600 font-bold py-3 rounded-xl hover:bg-red-50 transition-colors text-center"
              >
                VER NÚMEROS DE EMERGÊNCIA
              </button>
            </div>

            {/* Quick Access Grid */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 px-1">Protocolos Rápidos</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.values(PROTOCOLS).map((proto) => (
                  <button
                    key={proto.id}
                    onClick={() => openProtocol(proto.id)}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-4 text-left group"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                      proto.color === 'red' ? 'bg-red-100 text-red-600' :
                      proto.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      proto.color === 'rose' ? 'bg-rose-100 text-rose-600' :
                      proto.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                      proto.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                      proto.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {renderIcon(proto.iconName, "w-6 h-6")}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{proto.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-1">{proto.shortDesc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === ViewState.NUMBERS && <EmergencyDialer />}

        {view === ViewState.AI_ASSISTANT && <AIAssistant />}

        {view === ViewState.PROTOCOL_DETAIL && selectedProtocol && (
          <ProtocolViewer 
            data={selectedProtocol} 
            onBack={() => setView(ViewState.HOME)} 
          />
        )}

      </main>

      {/* Share Modal */}
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)}
        url={window.location.href}
      />

      {/* Sticky Bottom Nav for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:hidden z-40 px-6 py-3 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <button onClick={() => handleNavigate(ViewState.HOME)} className={`flex flex-col items-center ${view === ViewState.HOME ? 'text-blue-600' : 'text-slate-400'}`}>
             <Activity className="w-6 h-6" />
             <span className="text-[10px] font-bold mt-1">Início</span>
          </button>
          <button onClick={() => handleNavigate(ViewState.NUMBERS)} className={`flex flex-col items-center ${view === ViewState.NUMBERS ? 'text-red-600' : 'text-slate-400'}`}>
             <ShieldAlert className="w-6 h-6" />
             <span className="text-[10px] font-bold mt-1">S.O.S</span>
          </button>
          <button onClick={() => handleNavigate(ViewState.AI_ASSISTANT)} className={`flex flex-col items-center ${view === ViewState.AI_ASSISTANT ? 'text-blue-600' : 'text-slate-400'}`}>
             <Wind className="w-6 h-6" />
             <span className="text-[10px] font-bold mt-1">IA Ajuda</span>
          </button>
      </div>
    </div>
  );
};

export default App;