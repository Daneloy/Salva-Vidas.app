import React from 'react';
import { Menu, Phone, MessageSquare, Activity, QrCode } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  onNavigate: (view: ViewState) => void;
  currentView: ViewState;
  onShare: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, onShare }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate(ViewState.HOME)}
        >
          <div className="bg-red-600 p-1.5 rounded-lg">
            <Activity className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none">SalvaVidas</h1>
            <span className="text-xs text-red-600 font-semibold tracking-wider">BLS & EMERGÊNCIA</span>
          </div>
        </div>

        <nav className="flex gap-2 items-center">
           <button 
            onClick={() => onNavigate(ViewState.NUMBERS)}
            className={`p-2 rounded-full transition-colors ${currentView === ViewState.NUMBERS ? 'bg-red-50 text-red-600' : 'text-slate-500 hover:bg-slate-100'}`}
            aria-label="Telefones de Emergência"
          >
            <Phone className="w-6 h-6" />
          </button>
          <button 
            onClick={() => onNavigate(ViewState.AI_ASSISTANT)}
            className={`p-2 rounded-full transition-colors ${currentView === ViewState.AI_ASSISTANT ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-100'}`}
            aria-label="Assistente IA"
          >
            <MessageSquare className="w-6 h-6" />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1"></div>
          <button 
            onClick={onShare}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Compartilhar App"
          >
            <QrCode className="w-6 h-6" />
          </button>
        </nav>
      </div>
    </header>
  );
};