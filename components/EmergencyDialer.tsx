import React from 'react';
import { PhoneCall, ShieldAlert, Flame, Syringe } from 'lucide-react';
import { EMERGENCY_SERVICES } from '../constants';

export const EmergencyDialer: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 px-2">Serviços de Emergência</h2>
      <div className="grid gap-4">
        {EMERGENCY_SERVICES.map((service) => (
          <div key={service.number} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col sm:flex-row">
            <div className={`${service.color} p-6 flex flex-col justify-center items-center sm:w-32 shrink-0`}>
              <span className={`text-3xl font-black ${service.textColor}`}>{service.number}</span>
              <span className={`text-sm font-bold uppercase ${service.textColor} opacity-90`}>{service.name}</span>
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-center">
              <p className="text-slate-600 text-sm mb-4">{service.description}</p>
              <a 
                href={`tel:${service.number}`}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg font-bold transition-transform active:scale-95 ${service.color} ${service.textColor} opacity-90 hover:opacity-100`}
              >
                <PhoneCall className="w-5 h-5" />
                LIGAR AGORA
              </a>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">
          <ShieldAlert className="w-5 h-5" />
          Quando ligar?
        </h3>
        <p className="text-sm text-yellow-800">
          Mantenha a calma. Informe: <strong>O que aconteceu</strong>, <strong>Onde</strong> (endereço e referência), e <strong>Quantas vítimas</strong>. Não desligue até ser autorizado.
        </p>
      </div>
    </div>
  );
};