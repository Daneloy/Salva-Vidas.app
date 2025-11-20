import React from 'react';
import { ArrowLeft, AlertTriangle, HeartPulse, Wind, Droplets, Flame, Activity, Disc, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { ProtocolData } from '../types';

interface ProtocolViewerProps {
  data: ProtocolData;
  onBack: () => void;
}

export const ProtocolViewer: React.FC<ProtocolViewerProps> = ({ data, onBack }) => {
  // Dynamic icon map
  const IconMap: Record<string, React.ElementType> = {
    HeartPulse, Wind, Droplets, Flame, Activity, Disc, ShieldAlert
  };
  const Icon = IconMap[data.iconName] || Activity;

  const colorClasses: Record<string, string> = {
    red: 'bg-red-600 text-red-50 border-red-200',
    blue: 'bg-blue-600 text-blue-50 border-blue-200',
    rose: 'bg-rose-600 text-rose-50 border-rose-200',
    orange: 'bg-orange-600 text-orange-50 border-orange-200',
    purple: 'bg-purple-600 text-purple-50 border-purple-200',
    slate: 'bg-slate-600 text-slate-50 border-slate-200',
    yellow: 'bg-yellow-600 text-yellow-50 border-yellow-200',
  };
  
  const headerColor = colorClasses[data.color] || colorClasses.red;

  return (
    <div className="animate-fade-in bg-white min-h-[80vh] rounded-t-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className={`${headerColor} p-6 sticky top-0 z-10`}>
        <button 
          onClick={onBack}
          className="mb-4 flex items-center text-sm font-medium opacity-90 hover:opacity-100 hover:underline"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> Voltar
        </button>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <Icon className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold leading-tight">{data.title}</h2>
        </div>
      </div>

      {/* Steps Content */}
      <div className="p-5 pb-24">
        <div className="space-y-8">
          {data.steps.map((step, index) => (
            <div key={index} className="relative pl-8 border-l-2 border-slate-200">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 bg-white">
                <div className={`w-4 h-4 rounded-full border-2 ${data.color === 'red' ? 'border-red-500 bg-red-500' : 'border-slate-400 bg-slate-400'}`}></div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-700 text-lg leading-relaxed mb-3">
                {step.description}
              </p>
              
              {step.warning && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-md flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800 font-medium">{step.warning}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-green-50 rounded-xl border border-green-100 text-center">
          <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <p className="text-green-800 font-medium">
            Continue monitorando a vítima até a chegada do socorro especializado.
          </p>
        </div>
      </div>
    </div>
  );
};