import { ProtocolData, ProtocolType } from './types';
import { HeartPulse, Wind, Droplets, Flame, Activity, Disc, ShieldAlert } from 'lucide-react';

export const EMERGENCY_SERVICES = [
  {
    number: '192',
    name: 'SAMU',
    description: 'Emergências médicas clínicas (infarto, AVC), acidentes com vítimas, choques elétricos.',
    color: 'bg-red-600',
    textColor: 'text-white'
  },
  {
    number: '193',
    name: 'Bombeiros',
    description: 'Incêndios, resgates, acidentes com presos em ferragens, vazamento de gás, traumas.',
    color: 'bg-yellow-500',
    textColor: 'text-black'
  },
  {
    number: '190',
    name: 'Polícia Militar',
    description: 'Crimes em andamento, risco à segurança pública, agressões.',
    color: 'bg-slate-800',
    textColor: 'text-white'
  },
  {
    number: '199',
    name: 'Defesa Civil',
    description: 'Desastres naturais, inundações, desabamentos, risco geológico.',
    color: 'bg-orange-600',
    textColor: 'text-white'
  }
];

export const PROTOCOLS: Record<ProtocolType, ProtocolData> = {
  [ProtocolType.PCR_ADULT]: {
    id: ProtocolType.PCR_ADULT,
    title: 'PCR e Uso do DEA',
    iconName: 'HeartPulse',
    color: 'red',
    shortDesc: 'Parada Cardiorrespiratória em Adultos',
    steps: [
      {
        title: '1. Segurança da Cena',
        description: 'Verifique se o local é seguro para você e para a vítima. Se não for, não se aproxime.',
        warning: 'Sua segurança vem em primeiro lugar.'
      },
      {
        title: '2. Verifique a Responsividade',
        description: 'Toque nos ombros da vítima e chame alto: "Senhor(a), senhor(a)?". Observe se há movimento ou respiração (Gasping não é respiração normal).',
      },
      {
        title: '3. Chame Ajuda (192 e DEA)',
        description: 'Se não responder: Aponte para alguém e diga "Ligue 192 e traga o DEA". Se estiver sozinho, ligue 192 no viva-voz.',
        warning: 'Não atrase o pedido de ajuda.'
      },
      {
        title: '4. Cheque o Pulso e Respiração',
        description: 'Simultaneamente, cheque o pulso carotídeo (pescoço) e a respiração visual por no máximo 10 segundos.',
      },
      {
        title: '5. Inicie as Compressões (RCP)',
        description: 'Se sem pulso/respiração: Inicie compressões torácicas. Centro do peito, braços esticados, deprima o tórax 5-6cm. Ritmo: 100 a 120 por minuto.',
        warning: 'Comprima forte e rápido. Permita o retorno total do tórax.'
      },
      {
        title: '6. Uso do DEA (Assim que chegar)',
        description: 'Ligue o DEA. Posicione as pás conforme o desenho (uma abaixo da clavícula direita, outra na lateral esquerda do tórax). Siga os comandos de voz.',
      },
      {
        title: '7. Análise e Choque',
        description: 'Afaste-se quando o DEA disser "Analisando ritmo" ou "Choque recomendado". Pressione o botão de choque se indicado.',
        warning: 'Ninguém deve tocar na vítima durante o choque.'
      },
      {
        title: '8. Reinicie a RCP',
        description: 'Imediatamente após o choque (ou se não indicado), reinicie as compressões por 2 minutos até nova análise do DEA.',
      }
    ]
  },
  [ProtocolType.ENGASGO]: {
    id: ProtocolType.ENGASGO,
    title: 'Engasgo (OVACE)',
    iconName: 'Wind',
    color: 'blue',
    shortDesc: 'Manobra de Heimlich',
    steps: [
      {
        title: '1. Avalie a Gravidade',
        description: 'Se a vítima tosse ou fala, incentive a tosse. Se não emite som e leva as mãos ao pescoço, é grave.',
      },
      {
        title: '2. Posicionamento',
        description: 'Posicione-se atrás da vítima. Coloque uma perna entre as pernas da vítima para base.',
      },
      {
        title: '3. Manobra de Heimlich',
        description: 'Feche uma mão em punho. Coloque a face do polegar contra o abdome da vítima, na linha média, pouco acima do umbigo e bem abaixo do osso esterno.',
      },
      {
        title: '4. Compressões Abdominais',
        description: 'Segure o punho com a outra mão e faça compressões rápidas para dentro e para cima (formato de J).',
        warning: 'Repita até o objeto sair ou a vítima ficar inconsciente.'
      },
      {
        title: '5. Vítima Inconsciente',
        description: 'Se a vítima desmaiar, deite-a no chão cuidadosamente. Ligue 192. Inicie RCP (compressões). Verifique a boca antes de ventilar se ver o objeto.',
      }
    ]
  },
  [ProtocolType.SANGRAMENTO]: {
    id: ProtocolType.SANGRAMENTO,
    title: 'Hemorragias',
    iconName: 'Droplets',
    color: 'rose',
    shortDesc: 'Controle de sangramento externo',
    steps: [
      {
        title: '1. Segurança e EPI',
        description: 'Use luvas se possível. Evite contato direto com sangue.',
      },
      {
        title: '2. Compressão Direta',
        description: 'Aplique pressão firme e contínua diretamente sobre a ferida com um pano limpo ou gaze.',
        warning: 'Não remova o pano se encharcar, coloque outro por cima.'
      },
      {
        title: '3. Elevação',
        description: 'Se possível e não houver fratura, eleve o membro ferido acima do nível do coração.',
      },
      {
        title: '4. Torniquete (Sangramento massivo em membros)',
        description: 'Se a compressão não parar sangramento grave em braço/perna, aplique um torniquete comercial ou improvisado (bandagem larga + bastão) 5-7cm acima da ferida. Aperte até parar o sangramento.',
        warning: 'Anote o horário da aplicação. Não afrouxe.'
      }
    ]
  },
  [ProtocolType.QUEIMADURA]: {
    id: ProtocolType.QUEIMADURA,
    title: 'Queimaduras',
    iconName: 'Flame',
    color: 'orange',
    shortDesc: 'Térmicas, químicas ou elétricas',
    steps: [
      {
        title: '1. Interrompa o Processo',
        description: 'Apague o fogo (pare, deite e role), remova a fonte de calor ou lave o produto químico.',
      },
      {
        title: '2. Resfriamento',
        description: 'Resfrie a área com água corrente em temperatura ambiente por 10-20 minutos.',
        warning: 'NUNCA use gelo direto, pasta de dente, manteiga ou pó de café.'
      },
      {
        title: '3. Proteção',
        description: 'Cubra a queimadura com filme plástico (PVC) limpo ou pano estéril não aderente. Não estoure bolhas.',
      },
      {
        title: '4. Monitoramento',
        description: 'Queimaduras extensas ou em face/genitais requerem atendimento hospitalar imediato (192).',
      }
    ]
  },
  [ProtocolType.SINCOPE]: {
    id: ProtocolType.SINCOPE,
    title: 'Síncope (Desmaio)',
    iconName: 'Activity',
    color: 'purple',
    shortDesc: 'Perda transória de consciência',
    steps: [
      {
        title: '1. Posição Segura',
        description: 'Deite a vítima de costas (decúbito dorsal) em superfície plana.',
      },
      {
        title: '2. Elevação dos Membros',
        description: 'Eleve as pernas da vítima cerca de 30cm para facilitar o retorno venoso (se não houver trauma).',
      },
      {
        title: '3. Vias Aéreas',
        description: 'Afrouxe roupas apertadas no pescoço e cintura. Verifique se respira bem.',
      },
      {
        title: '4. Recuperação',
        description: 'Não dê água ou comida até recuperação total. Se não acordar em 1-2 minutos, chame o 192.',
      }
    ]
  },
  [ProtocolType.OBJETO_ENCRAVADO]: {
    id: ProtocolType.OBJETO_ENCRAVADO,
    title: 'Objeto Encravado',
    iconName: 'Disc',
    color: 'slate',
    shortDesc: 'Facas, vidros, ferragens',
    steps: [
      {
        title: '1. NÃO REMOVA',
        description: 'Jamais tente retirar o objeto. A remoção pode causar hemorragia incontrolável.',
        warning: 'A retirada deve ser feita apenas em centro cirúrgico.'
      },
      {
        title: '2. Estabilização',
        description: 'Faça um curativo em volta do objeto para imobilizá-lo e evitar que se mova durante o transporte. Use rolos de gaze ou tecidos.',
      },
      {
        title: '3. Controle o Sangramento',
        description: 'Faça pressão nas bordas da ferida, mas nunca sobre o objeto.',
      },
      {
        title: '4. Transporte',
        description: 'Acione o 193 (Bombeiros) para corte do objeto se necessário ou 192 para transporte.',
      }
    ]
  },
  [ProtocolType.FRATURA]: {
    id: ProtocolType.FRATURA,
    title: 'Fixação e Fraturas',
    iconName: 'ShieldAlert',
    color: 'yellow',
    shortDesc: 'Imobilização provisória',
    steps: [
      {
        title: '1. Não Tente Realinhar',
        description: 'Não tente colocar o osso no lugar. Movimente o mínimo possível.',
      },
      {
        title: '2. Imobilização',
        description: 'Imobilize a articulação acima e a abaixo da fratura. Use talas (papelão, madeira) acolchoadas.',
      },
      {
        title: '3. Fixação',
        description: 'Amarre a tala com tiras de pano, firme mas sem cortar a circulação.',
      },
      {
        title: '4. Checagem',
        description: 'Verifique a perfusão (cor) e temperatura das extremidades (dedos) após amarrar.',
      }
    ]
  }
};