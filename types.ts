export enum ViewState {
  HOME = 'HOME',
  NUMBERS = 'NUMBERS',
  AI_ASSISTANT = 'AI_ASSISTANT',
  PROTOCOL_DETAIL = 'PROTOCOL_DETAIL'
}

export enum ProtocolType {
  PCR_ADULT = 'PCR_ADULT',
  ENGASGO = 'ENGASGO',
  SANGRAMENTO = 'SANGRAMENTO',
  QUEIMADURA = 'QUEIMADURA',
  SINCOPE = 'SINCOPE',
  OBJETO_ENCRAVADO = 'OBJETO_ENCRAVADO',
  FRATURA = 'FRATURA'
}

export interface ProtocolStep {
  title: string;
  description: string;
  warning?: string;
}

export interface ProtocolData {
  id: ProtocolType;
  title: string;
  iconName: string;
  color: string;
  shortDesc: string;
  steps: ProtocolStep[];
  videoUrl?: string; // Placeholder for potential video
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}