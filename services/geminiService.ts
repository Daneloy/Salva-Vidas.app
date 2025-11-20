// BASE DE CONHECIMENTO OFFLINE
// Este arquivo substitui a IA generativa por respostas pré-aprovadas e seguras.

interface KnowledgeItem {
  keywords: string[];
  response: string;
}

const KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    keywords: ['parada', 'pcr', 'coração', 'massagem', 'rcp', 'pulso', 'respira', 'inconsciente'],
    response: `1. **LIGUE 192 IMEDIATAMENTE** e peça um DEA.\n2. **Cheque responsividade e respiração** (máx 10s).\n3. Se não respira/gasping: **Inicie RCP**.\n4. Posicione as mãos no centro do peito, entre os mamilos.\n5. Comprima forte (5cm) e rápido (100-120/min).\n6. Não pare até o socorro chegar ou a vítima reagir.`
  },
  {
    keywords: ['engasgo', 'engasgou', 'sufocando', 'heimlich', 'garganta', 'respirar', 'tosse'],
    response: `1. Pergunte: "Você está engasgado?". Se a vítima tossir, incentive a tosse.\n2. Se não emitir som: **Inicie Manobra de Heimlich**.\n3. Abrace a vítima por trás.\n4. Feche a mão no "boca do estômago" (acima do umbigo).\n5. Faça compressões rápidas para dentro e para cima (J).\n6. Se desmaiar: Deite-a e inicie RCP.`
  },
  {
    keywords: ['sangue', 'sangramento', 'corte', 'ferida', 'hemorragia', 'faca', 'cortou'],
    response: `1. Use luvas se possível.\n2. **Compressão Direta**: Pressione a ferida com pano limpo firmemente.\n3. Mantenha a pressão até parar.\n4. Se for em braço/perna e não parar: Considere **Torniquete** 5cm acima da ferida.\n5. Nunca retire um objeto encravado.\n6. Eleve o membro se não houver fratura.`
  },
  {
    keywords: ['queimadura', 'fogo', 'quente', 'agua', 'oleo', 'vapor', 'queimou'],
    response: `1. Afaste a vítima da fonte de calor.\n2. **Resfrie com água corrente** (temp. ambiente) por 20 min.\n3. **NÃO passe** pasta de dente, manteiga ou gelo.\n4. Cubra com pano limpo ou filme plástico sem apertar.\n5. Se for extensa ou no rosto: Ligue 192.`
  },
  {
    keywords: ['desmaio', 'sincope', 'tontura', 'caiu', 'apagou', 'pressao'],
    response: `1. Deite a vítima de barriga para cima.\n2. **Eleve as pernas** (30cm) se não houver trauma.\n3. Afrouxe roupas apertadas.\n4. **NÃO dê água** ou comida.\n5. Se não acordar em 1 minuto ou tiver dor no peito: Ligue 192.`
  },
  {
    keywords: ['convulsao', 'ataque', 'se debatendo', 'epilepsia', 'tremendo'],
    response: `1. **Não segure** a vítima.\n2. Proteja a cabeça (coloque algo macio embaixo).\n3. Afaste objetos perigosos ao redor.\n4. **NÃO coloque nada na boca** (dedo, pano, colher).\n5. Ao terminar, vire a vítima de lado.\n6. Ligue 192 se for a primeira vez ou durar >5 min.`
  },
  {
    keywords: ['fratura', 'quebrou', 'osso', 'dor', 'inchaco', 'deformidade'],
    response: `1. **Não tente colocar o osso no lugar**.\n2. Imobilize como encontrar (com talas de papelão/madeira).\n3. Fixe a articulação acima e abaixo da lesão.\n4. Aplique gelo indireto (com pano) para dor.\n5. Vá ao hospital ou chame 192.`
  },
  {
    keywords: ['choque', 'eletrico', 'eletricidade', 'raio', 'fio'],
    response: `1. **Não toque na vítima** se ela ainda estiver em contato com a fonte.\n2. Desligue a energia geral ou afaste o fio com material seco e não condutor (vassoura de madeira).\n3. Cheque respiração.\n4. Se não respirar: Inicie RCP e ligue 192.\n5. Trate queimaduras se houver.`
  },
  {
    keywords: ['picada', 'cobra', 'aranha', 'escorpiao', 'veneno', 'bicho'],
    response: `1. **Lave o local** com água e sabão.\n2. Mantenha o membro elevado.\n3. **NÃO chupe o veneno**, não corte e não faça torniquete.\n4. Leve a vítima imediatamente ao hospital.\n5. Se possível, tire foto do animal (com segurança).`
  },
  {
    keywords: ['avc', 'derrame', 'boca torta', 'fala', 'braço'],
    response: `Use a escala SAMU:\n1. **S**orriso: Peça para sorrir (boca torta?).\n2. **A**braço: Peça para levantar os braços (um cai?).\n3. **M**úsica: Peça para cantar/falar (fala enrolada?).\n4. **U**rgente: Ligue 192 imediatamente se houver 1 sinal positivo. Tempo é cérebro.`
  },
  {
    keywords: ['afogamento', 'agua', 'piscina', 'mar', 'rio'],
    response: `1. Retire da água apenas se for seguro para você.\n2. Cheque respiração.\n3. Se não respira: Inicie RCP (focando em ventilações se treinado, ou apenas compressões).\n4. Se vomitar, vire de lado.\n5. Mantenha aquecido e ligue 192.`
  }
];

const DEFAULT_RESPONSE = `Não entendi exatamente sua dúvida. Por segurança:\n\n1. Mantenha a calma.\n2. Se houver risco de vida, **Ligue 192**.\n3. Tente reformular usando palavras-chave como: "Engasgo", "Parada Cardíaca", "Queimadura", "Sangramento".`;

// Normaliza texto para busca (remove acentos e lowercase)
const normalize = (text: string) => {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

export const generateFirstAidAdvice = async (userQuery: string): Promise<string> => {
  // Simula um pequeno delay de "processamento" para UX natural
  await new Promise(resolve => setTimeout(resolve, 600));

  const query = normalize(userQuery);

  // Busca por correspondência de palavras-chave
  // Prioriza o item que tiver mais palavras-chave encontradas na query
  let bestMatch = null;
  let maxMatches = 0;

  for (const item of KNOWLEDGE_BASE) {
    let currentMatches = 0;
    for (const keyword of item.keywords) {
      if (query.includes(keyword)) {
        currentMatches++;
      }
    }

    if (currentMatches > 0 && currentMatches > maxMatches) {
      maxMatches = currentMatches;
      bestMatch = item;
    }
  }

  if (bestMatch) {
    return bestMatch.response;
  }

  return DEFAULT_RESPONSE;
};