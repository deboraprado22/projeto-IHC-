// ============================================================================
// 1. ESTADO GLOBAL DO APLICATIVO
// ============================================================================
const appState = {
  telaAtual: 'login',
  estrelas: 12,
  moduloAtual: 'MÓDULO 4',
  progressoModulo: 75,
  nivelSugerido: null,
  letraSelecionadaIdx: 0,
  palavraSelecionadaIdx: 0,
  fraseLeituraIdx: 0,
  leituraAtiva: false,
  leituraTimers: [],
  gramaticaIdx: 0,
  gramaticaAcertos: 0,
  gramaticaRespondida: false,
  numeroSelecionadoIdx: 0,
  testeIdx: 0,
  testeAcertos: 0,
  testeRespondido: false,
  diagIdx: 0,
  diagResultado: {
    letras_reconhecidas: [],
    numeros_reconhecidos: [],
    reconhece_silabas: false,
    le_palavras: false,
    le_frases: false,
    le_textos: false,
    nivel_sugerido: 'pre_silabico',
  },
};

// ============================================================================
// 2. BANCOS DE DADOS (AULAS YOUTUBE, ALFABETO, PALAVRAS, LEITURA, GRAMÁTICA, NÚMEROS, DIAGNÓSTICO)
// ============================================================================
const CATEGORIAS_AULAS = {
  letras: {
    titulo: 'LETRAS',
    classeCor: 'cat-letras',
    aulas: [
      {
        titulo: 'ALFABETO - O SOM DAS LETRAS',
        gradiente: 'linear-gradient(135deg, #1E3A8A, #3730A3)',
        emojis: '🐘 👩🏽‍🏫 🌻',
        subtitulo: 'ALFABETO - O SOM DAS LETRAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=o+som+das+letras+alfabetizacao',
      },
      {
        titulo: 'O SOM DAS LETRAS',
        gradiente: 'linear-gradient(135deg, #059669, #0D9488)',
        emojis: '😮 😬 😗',
        subtitulo: 'ARTICULAÇÃO /A/ /E/ /O/',
        youtubeUrl: 'https://www.youtube.com/results?search_query=o+som+das+letras+fonetica',
      },
      {
        titulo: 'SOM DAS LETRAS',
        gradiente: 'linear-gradient(135deg, #DB2777, #9333EA)',
        emojis: '🔊 🤫 🗣️',
        subtitulo: 'SONS E FONEMAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=som+das+letras+alfabetizacao+adultos',
      },
      {
        titulo: 'O SOM DAS LETRAS COM MÚSICA',
        gradiente: 'linear-gradient(135deg, #0284C7, #F59E0B)',
        emojis: '🌈 👩🏻‍🎤 🎶',
        subtitulo: 'MÚSICA DO ALFABETO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=o+som+das+letras+com+musica',
      },
    ],
  },
  palavras: {
    titulo: 'PALAVRAS',
    classeCor: 'cat-palavras',
    aulas: [
      {
        titulo: 'TESTE DE FLUÊNCIA EM 1 MINUTO',
        gradiente: 'linear-gradient(135deg, #2563EB, #EC4899)',
        emojis: '⏱️ 📣',
        subtitulo: 'TESTE DE FLUÊNCIA EM 1 MINUTO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=teste+de+fluencia+em+1+minuto+leitura',
      },
      {
        titulo: 'TREINO DE FLUÊNCIA',
        gradiente: 'linear-gradient(135deg, #F59E0B, #EA580C)',
        emojis: '🚀 ✏️',
        subtitulo: 'TREINO DE FLUÊNCIA',
        youtubeUrl: 'https://www.youtube.com/results?search_query=treino+de+fluencia+leitora+palavras',
      },
      {
        titulo: 'TESTE DE FLUÊNCIA LEITORA',
        gradiente: 'linear-gradient(135deg, #0EA5E9, #1D4ED8)',
        emojis: '📖 ✨',
        subtitulo: 'LEITURA EM 1 MINUTO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=teste+de+fluencia+leitora+leitura+em+1+minuto',
      },
      {
        titulo: 'BABÁ BEBÊ BICO BOCA',
        gradiente: 'linear-gradient(135deg, #0D9488, #0284C7)',
        emojis: '👩🏽‍🏫 📚',
        subtitulo: 'CAFÉ • CAMA • DADO • DEDO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=baba+bebe+bico+boca+leitura+alfabetizacao',
      },
    ],
  },
  leitura: {
    titulo: 'LEITURA',
    classeCor: 'cat-leitura',
    aulas: [
      {
        titulo: 'CHICO, O CACHORRO',
        gradiente: 'linear-gradient(135deg, #EA580C, #D97706)',
        emojis: '🐕 📖',
        subtitulo: 'VAMOS PRATICAR LEITURA',
        youtubeUrl: 'https://www.youtube.com/results?search_query=vamos+praticar+leitura+chico+o+cachorro',
      },
      {
        titulo: 'A VACA VIU O GATINHO',
        gradiente: 'linear-gradient(135deg, #16A34A, #059669)',
        emojis: '🐮 🐑 🐱',
        subtitulo: 'LEITURA DE FRASES CURTAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=leitura+frases+curtas+a+vaca+viu+o+cachorro',
      },
      {
        titulo: 'EU MORO EM UMA CASA AMARELA',
        gradiente: 'linear-gradient(135deg, #7C3AED, #10B981)',
        emojis: '🏡 🌻',
        subtitulo: 'LEITURA GUIADA DE TEXTO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=leitura+guiada+pequenos+textos+alfabetizacao',
      },
      {
        titulo: 'BIA TEM UMA BONECA',
        gradiente: 'linear-gradient(135deg, #065F46, #047857)',
        emojis: '👩🏻‍🏫 👧🏻',
        subtitulo: 'LEITURA COM RÍTMICA',
        youtubeUrl: 'https://www.youtube.com/results?search_query=leitura+silabica+professora+alfabetizacao',
      },
    ],
  },
  gramatica: {
    titulo: 'GRAMÁTICA',
    classeCor: 'cat-gramatica',
    aulas: [
      {
        titulo: 'MONOSSÍLABAS',
        gradiente: 'linear-gradient(135deg, #EA580C, #F59E0B)',
        emojis: '🧒🏽 1️⃣ 👧🏻',
        subtitulo: 'MONOSSÍLABAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=monossilabas+separacao+de+silabas',
      },
      {
        titulo: 'DISSÍLABAS',
        gradiente: 'linear-gradient(135deg, #7E22CE, #A855F7)',
        emojis: '🧒🏽 2️⃣ 👧🏻',
        subtitulo: 'DISSÍLABAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=dissilabas+separacao+de+silabas',
      },
      {
        titulo: 'POLISSÍLABAS',
        gradiente: 'linear-gradient(135deg, #1D4ED8, #3B82F6)',
        emojis: '🧒🏽 4️⃣ 👧🏻',
        subtitulo: 'POLISSÍLABAS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=polissilabas+separacao+de+silabas',
      },
      {
        titulo: 'OXÍTONAS, PAROXÍTONAS E PROPAROXÍTONAS',
        gradiente: 'linear-gradient(135deg, #DC2626, #E11D48)',
        emojis: '👦🏽 👉 🎯',
        subtitulo: 'SÍLABA TÔNICA',
        youtubeUrl: 'https://www.youtube.com/results?search_query=oxitonas+paroxitonas+e+proparoxitonas',
      },
    ],
  },
  numeros: {
    titulo: 'NÚMEROS',
    classeCor: 'cat-numeros',
    aulas: [
      {
        titulo: 'NÚMEROS DE 1 A 10',
        gradiente: 'linear-gradient(135deg, #6D28D9, #4F46E5)',
        emojis: '1️⃣ 5️⃣ 🔟',
        subtitulo: 'NÚMEROS DE 1 A 10',
        youtubeUrl: 'https://www.youtube.com/results?search_query=numeros+de+1+a+10+alfabetizacao',
      },
      {
        titulo: 'CONTANDO OS NÚMEROS 1 2 3',
        gradiente: 'linear-gradient(135deg, #1E293B, #0F172A)',
        emojis: '👦🏻 1 2 3',
        subtitulo: 'CONTANDO OS NÚMEROS',
        youtubeUrl: 'https://www.youtube.com/results?search_query=contando+os+numeros+1+2+3',
      },
      {
        titulo: '1 - UM AVIÃO',
        gradiente: 'linear-gradient(135deg, #10B981, #059669)',
        emojis: '1️⃣ ✈️',
        subtitulo: '1 - UM AVIÃO',
        youtubeUrl: 'https://www.youtube.com/results?search_query=numero+1+um+aviao+contagem',
      },
      {
        titulo: 'NÚMEROS E QUANTIDADES',
        gradiente: 'linear-gradient(135deg, #0284C7, #2563EB)',
        emojis: '2 • 4 • 6 • 10',
        subtitulo: 'NÚMEROS E QUANTIDADES',
        youtubeUrl: 'https://www.youtube.com/results?search_query=numeros+e+quantidades+alfabetizacao+matematica',
      },
    ],
  },
};

const ALFABETO_DADOS = [
  { letra: 'A', vogal: true, exemplo: 'A de ABELHA 🐝' },
  { letra: 'B', vogal: false, exemplo: 'B de BOLA ⚽' },
  { letra: 'C', vogal: false, exemplo: 'C de CASA 🏠' },
  { letra: 'D', vogal: false, exemplo: 'D de DADO 🎲' },
  { letra: 'E', vogal: true, exemplo: 'E de ELEFANTE 🐘' },
  { letra: 'F', vogal: false, exemplo: 'F de FACA 🔪' },
  { letra: 'G', vogal: false, exemplo: 'G de GATO 🐱' },
  { letra: 'H', vogal: false, exemplo: 'H de HORA ⏰' },
  { letra: 'I', vogal: true, exemplo: 'I de IGREJA ⛪' },
  { letra: 'J', vogal: false, exemplo: 'J de JANELA 🪟' },
  { letra: 'K', vogal: false, exemplo: 'K de KIWI 🥝' },
  { letra: 'L', vogal: false, exemplo: 'L de LEITE 🥛' },
  { letra: 'M', vogal: false, exemplo: 'M de MAÇÃ 🍎' },
  { letra: 'N', vogal: false, exemplo: 'N de NAVIO 🚢' },
  { letra: 'O', vogal: true, exemplo: 'O de OVO 🥚' },
  { letra: 'P', vogal: false, exemplo: 'P de PÃO 🍞' },
  { letra: 'Q', vogal: false, exemplo: 'Q de QUEIJO 🧀' },
  { letra: 'R', vogal: false, exemplo: 'R de RÁDIO 📻' },
  { letra: 'S', vogal: false, exemplo: 'S de SAPATO 👟' },
  { letra: 'T', vogal: false, exemplo: 'T de TELEFONE 📱' },
  { letra: 'U', vogal: true, exemplo: 'U de UVA 🍇' },
  { letra: 'V', vogal: false, exemplo: 'V de VACA 🐮' },
  { letra: 'W', vogal: false, exemplo: 'W de WIFI 📶' },
  { letra: 'X', vogal: false, exemplo: 'X de XÍCARA ☕' },
  { letra: 'Y', vogal: false, exemplo: 'Y de YOGA 🧘' },
  { letra: 'Z', vogal: false, exemplo: 'Z de ZEBRA 🦓' },
];

const PALAVRAS_COTIDIANO = [
  { palavra: 'CASA', silabas: 'CA - SA', emoji: '🏠', frase: 'Minha casa é acolhedora.' },
  { palavra: 'PÃO', silabas: 'PÃO', emoji: '🍞', frase: 'Pão quentinho no café.' },
  { palavra: 'ÁGUA', silabas: 'Á - GUA', emoji: '💧', frase: 'Beber água faz bem.' },
  { palavra: 'CAFÉ', silabas: 'CA - FÉ', emoji: '☕', frase: 'Uma xícara de café.' },
  { palavra: 'BOLA', silabas: 'BO - LA', emoji: '⚽', frase: 'A bola rola no campo.' },
  { palavra: 'MESA', silabas: 'ME - SA', emoji: '🪑', frase: 'O prato está na mesa.' },
  { palavra: 'SAPATO', silabas: 'SA - PA - TO', emoji: '👟', frase: 'Calcei meu sapato.' },
  { palavra: 'ESCOLA', silabas: 'ES - CO - LA', emoji: '🏫', frase: 'Vou estudar na escola.' },
  { palavra: 'MERCADO', silabas: 'MER - CA - DO', emoji: '🛒', frase: 'Compras no mercado.' },
  { palavra: 'ÔNIBUS', silabas: 'Ô - NI - BUS', emoji: '🚌', frase: 'Peguei o ônibus cedo.' },
  { palavra: 'REMÉDIO', silabas: 'RE - MÉ - DIO', emoji: '💊', frase: 'Tomar o remédio na hora.' },
  { palavra: 'FAMÍLIA', silabas: 'FA - MÍ - LIA', emoji: '👨‍👩‍👧', frase: 'Amo minha família.' },
];

const FRASES_LEITURA_GUIADA = [
  {
    titulo: 'Frase 1 • Dia a dia',
    textoCompleto: 'O GATO BEBE LEITE NO POTE.',
    palavras: [
      { texto: 'O', silabas: ['O'], duracao: 450 },
      { texto: 'GATO', silabas: ['GA', 'TO'], duracao: 750 },
      { texto: 'BEBE', silabas: ['BE', 'BE'], duracao: 750 },
      { texto: 'LEITE', silabas: ['LEI', 'TE'], duracao: 750 },
      { texto: 'NO', silabas: ['NO'], duracao: 500 },
      { texto: 'POTE.', silabas: ['PO', 'TE.'], duracao: 800 },
    ],
  },
  {
    titulo: 'Frase 2 • No Mercado',
    textoCompleto: 'MARIA VAI AO MERCADO COMPRAR PÃO.',
    palavras: [
      { texto: 'MARIA', silabas: ['MA', 'RI', 'A'], duracao: 850 },
      { texto: 'VAI', silabas: ['VAI'], duracao: 550 },
      { texto: 'AO', silabas: ['AO'], duracao: 500 },
      { texto: 'MERCADO', silabas: ['MER', 'CA', 'DO'], duracao: 900 },
      { texto: 'COMPRAR', silabas: ['COM', 'PRAR'], duracao: 800 },
      { texto: 'PÃO.', silabas: ['PÃO.'], duracao: 750 },
    ],
  },
  {
    titulo: 'Frase 3 • Manhã de Sol',
    textoCompleto: 'O SOL BRILHA CEDO NA JANELA.',
    palavras: [
      { texto: 'O', silabas: ['O'], duracao: 450 },
      { texto: 'SOL', silabas: ['SOL'], duracao: 600 },
      { texto: 'BRILHA', silabas: ['BRI', 'LHA'], duracao: 750 },
      { texto: 'CEDO', silabas: ['CE', 'DO'], duracao: 700 },
      { texto: 'NA', silabas: ['NA'], duracao: 500 },
      { texto: 'JANELA.', silabas: ['JA', 'NE', 'LA.'], duracao: 900 },
    ],
  },
];

const QUIZ_GRAMATICA = [
  {
    pergunta: 'Como se separa corretamente a palavra BONECA?',
    audio: 'Como se separa corretamente a palavra boneca?',
    destaque: 'BONECA',
    opcoes: ['BO - NE - CA', 'BON - EC - A', 'BO - NECA', 'BO - NE - C - A'],
    correta: 'BO - NE - CA',
    explicacao: 'BO - NE - CA tem 3 sílabas. É uma palavra Trissílaba.',
  },
  {
    pergunta: 'A palavra PÃO tem apenas 1 sílaba. Como ela é classificada?',
    audio: 'A palavra pão tem apenas uma sílaba. Como ela é classificada?',
    destaque: 'PÃO (1 sílaba)',
    opcoes: ['Monossílaba', 'Dissílaba', 'Trissílaba', 'Polissílaba'],
    correta: 'Monossílaba',
    explicacao: 'Palavras com 1 só sílaba (como PÃO, SOL, MÃO) são Monossílabas.',
  },
  {
    pergunta: 'Quantas sílabas tem a palavra CASA?',
    audio: 'Quantas sílabas tem a palavra casa?',
    destaque: 'CASA',
    opcoes: ['1 (Monossílaba)', '2 (Dissílaba)', '3 (Trissílaba)', '4 (Polissílaba)'],
    correta: '2 (Dissílaba)',
    explicacao: 'CA - SA possui 2 sílabas. É uma palavra Dissílaba.',
  },
  {
    pergunta: 'A palavra TELEFONE tem 4 sílabas. Como ela é classificada?',
    audio: 'A palavra telefone tem quatro sílabas. Como ela é classificada?',
    destaque: 'TELEFONE',
    opcoes: ['Monossílaba', 'Dissílaba', 'Trissílaba', 'Polissílaba'],
    correta: 'Polissílaba',
    explicacao: 'Palavras com 4 ou mais sílabas (TE - LE - FO - NE) são Polissílabas.',
  },
];

const NUMEROS_QUANTIDADES = [
  { numero: 1, extenso: 'UM', emoji: '🍎', contagemAudio: 'Um.' },
  { numero: 2, extenso: 'DOIS', emoji: '🍎', contagemAudio: 'Um, dois.' },
  { numero: 3, extenso: 'TRÊS', emoji: '🍎', contagemAudio: 'Um, dois, três.' },
  { numero: 4, extenso: 'QUATRO', emoji: '🍎', contagemAudio: 'Um, dois, três, quatro.' },
  { numero: 5, extenso: 'CINCO', emoji: '🍎', contagemAudio: 'Um, dois, três, quatro, cinco.' },
  { numero: 6, extenso: 'SEIS', emoji: '🍊', contagemAudio: 'Um, dois, três, quatro, cinco, seis.' },
  { numero: 7, extenso: 'SETE', emoji: '🍊', contagemAudio: 'Um, dois, três, quatro, cinco, seis, sete.' },
  { numero: 8, extenso: 'OITO', emoji: '🍊', contagemAudio: 'Um, dois, três, quatro, cinco, seis, sete, oito.' },
  { numero: 9, extenso: 'NOVE', emoji: '🍊', contagemAudio: 'Um, dois, três, quatro, cinco, seis, sete, oito, nove.' },
  { numero: 10, extenso: 'DEZ', emoji: '🍊', contagemAudio: 'Um, dois, três, quatro, cinco, seis, sete, oito, nove, dez.' },
];

const QUESTOES_TESTE_GERAL = [
  {
    tema: 'LETRAS',
    pergunta: 'Toque na letra de FACA:',
    audio: 'Toque na letra de faca.',
    destaque: '🔪 FACA',
    opcoes: ['F', 'V', 'M', 'P'],
    correta: 'F',
  },
  {
    tema: 'PALAVRAS',
    pergunta: 'Qual palavra do cotidiano corresponde à imagem 🚌?',
    audio: 'Qual palavra do cotidiano corresponde ao transporte mostrado na tela?',
    destaque: '🚌',
    opcoes: ['ÔNIBUS', 'SAPATO', 'MESA', 'CAFÉ'],
    correta: 'ÔNIBUS',
  },
  {
    tema: 'LEITURA',
    pergunta: 'Leia a frase: "O GATO BEBE LEITE NO POTE." O que o gato bebe?',
    audio: 'Leia a frase: O gato bebe leite no pote. O que o gato bebe?',
    destaque: 'O GATO BEBE LEITE NO POTE.',
    opcoes: ['LEITE', 'CAFÉ', 'SUCO', 'CHÁ'],
    correta: 'LEITE',
  },
  {
    tema: 'GRAMÁTICA',
    pergunta: 'Quantas sílabas tem a palavra ESCOLA?',
    audio: 'Quantas sílabas tem a palavra escola?',
    destaque: 'ESCOLA',
    opcoes: ['3 (Trissílaba)', '1 (Monossílaba)', '2 (Dissílaba)', '4 (Polissílaba)'],
    correta: '3 (Trissílaba)',
  },
  {
    tema: 'NÚMEROS',
    pergunta: 'Conte as maçãs: 🍎🍎🍎🍎. Qual é o número e sua escrita?',
    audio: 'Conte as maçãs na tela. Qual é o número e sua escrita?',
    destaque: '🍎 🍎 🍎 🍎',
    opcoes: ['4 - QUATRO', '3 - TRÊS', '5 - CINCO', '2 - DOIS'],
    correta: '4 - QUATRO',
  },
];

const ETAPAS_DIAGNOSTICO = [
  {
    categoria: 'letras',
    valorAlvo: 'A',
    instrucaoAudio: 'Toque na letra A.',
    instrucaoVisual: 'Toque na letra A',
    opcoes: [
      { texto: 'M', correta: false },
      { texto: 'A', correta: true },
      { texto: 'S', correta: false },
      { texto: 'O', correta: false },
    ],
  },
  {
    categoria: 'letras',
    valorAlvo: 'M',
    instrucaoAudio: 'Agora, toque na letra M.',
    instrucaoVisual: 'Toque na letra M',
    opcoes: [
      { texto: 'P', correta: false },
      { texto: 'B', correta: false },
      { texto: 'M', correta: true },
      { texto: 'L', correta: false },
    ],
  },
  {
    categoria: 'numeros',
    valorAlvo: '5',
    instrucaoAudio: 'Toque no número 5.',
    instrucaoVisual: 'Toque no número 5',
    opcoes: [
      { texto: '2', correta: false },
      { texto: '8', correta: false },
      { texto: '0', correta: false },
      { texto: '5', correta: true },
    ],
  },
  {
    categoria: 'silabas',
    valorAlvo: 'BO',
    instrucaoAudio: 'Onde está escrito BÔ, de BOLA?',
    instrucaoVisual: 'Onde está escrito BO (de BOLA)?',
    opcoes: [
      { texto: 'BO', correta: true },
      { texto: 'CA', correta: false },
      { texto: 'LA', correta: false },
      { texto: 'MA', correta: false },
    ],
  },
  {
    categoria: 'palavras',
    valorAlvo: 'CASA',
    instrucaoAudio: 'Onde está escrito a palavra CASA?',
    instrucaoVisual: 'Onde está escrito CASA?',
    opcoes: [
      { texto: 'CAMA', correta: false },
      { texto: 'MALA', correta: false },
      { texto: 'CASA', correta: true },
      { texto: 'SALA', correta: false },
    ],
  },
  {
    categoria: 'frases',
    valorAlvo: 'O gato bebe leite',
    instrucaoAudio: 'Leia a frase na tela e toque no animal que aparece nela.',
    textoApoio: 'O GATO BEBE LEITE.',
    opcoes: [
      { texto: '🐶 CACHORRO', correta: false },
      { texto: '🐱 GATO', correta: true },
      { texto: '🐮 VACA', correta: false },
      { texto: '🐦 PÁSSARO', correta: false },
    ],
  },
  {
    categoria: 'textos',
    valorAlvo: 'Pão',
    instrucaoAudio: 'Leia o bilhete na tela e responda: o que a pessoa foi comprar?',
    textoApoio: 'MARIA, FUI AO MERCADO COMPRAR PÃO. VOLTO ÀS 10 HORAS.',
    opcoes: [
      { texto: 'LEITE', correta: false },
      { texto: 'CAFÉ', correta: false },
      { texto: 'PÃO', correta: true },
      { texto: 'ARROZ', correta: false },
    ],
  },
];

const NIVEL_INFO = {
  pre_silabico: { titulo: 'Pré-Silábico (Módulo 1)', modulo: 'MÓDULO 1', progresso: 20 },
  silabico: { titulo: 'Silábico (Módulo 2)', modulo: 'MÓDULO 2', progresso: 45 },
  alfabetico_inicial: { titulo: 'Alfabético Inicial (Módulo 3)', modulo: 'MÓDULO 3', progresso: 65 },
  leitor_iniciante: { titulo: 'Leitor Iniciante (Módulo 4)', modulo: 'MÓDULO 4', progresso: 75 },
};

// ============================================================================
// 3. NAVEGAÇÃO, ÁUDIO (TTS) E UTILITÁRIOS
// ============================================================================
function navegarPara(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.classList.add('active');
    appState.telaAtual = screenId;
  }

  const bottomNav = document.getElementById('bottom-nav');
  if (screenId === 'login') {
    bottomNav.classList.add('hidden');
  } else {
    bottomNav.classList.remove('hidden');
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => btn.classList.remove('active'));
  if (screenId === 'home') document.querySelector('[data-nav="home"]').classList.add('active');
  if (screenId.startsWith('aulas')) document.querySelector('[data-nav="aulas"]').classList.add('active');
  if (screenId.startsWith('pratique')) document.querySelector('[data-nav="pratique"]').classList.add('active');

  document.getElementById('app-shell').scrollTop = 0;
}

function falarTexto(texto, rate = 0.9) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = 'pt-BR';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  } catch (e) {
    console.warn('TTS indisponível:', e);
  }
}

let toastTimer = null;
function exibirToast(msg) {
  const el = document.getElementById('toast-banner');
  document.getElementById('toast-message').textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

function adicionarEstrelas(qtd, mensagem) {
  appState.estrelas += qtd;
  document.getElementById('home-estrelas-valor').textContent = appState.estrelas;
  if (mensagem) exibirToast(mensagem);
}

function fazerLogin() {
  navegarPara('home');
  falarTexto('Olá Lindalva! Bem-vinda de volta.');
}

// ============================================================================
// 4. AULAS E REDIRECIONAMENTO AO YOUTUBE
// ============================================================================
function abrirCategoriaAula(chave) {
  const cat = CATEGORIAS_AULAS[chave];
  if (!cat) return;

  const badge = document.getElementById('aulas-detalhe-badge');
  badge.textContent = cat.titulo;
  badge.className = `category-pill ${cat.classeCor}`;

  const container = document.getElementById('aulas-lista-cards');
  container.innerHTML = '';

  cat.aulas.forEach((aula) => {
    const btn = document.createElement('button');
    btn.className = 'video-card-btn';
    btn.onclick = () => {
      adicionarEstrelas(1, `🎬 Abrindo "${aula.titulo}" no YouTube (+1 ⭐)`);
      window.open(aula.youtubeUrl, '_blank', 'noopener,noreferrer');
    };

    btn.innerHTML = `
      <div class="capa-thumb" style="background: ${aula.gradiente}">
        <div style="text-align: left; max-width: 195px;">
          <p style="font-size: 13px; font-weight: 900; line-height: 1.2;">${aula.subtitulo}</p>
        </div>
        <span style="font-size: 32px;">${aula.emojis}</span>
        <span class="yt-badge">YouTube ↗</span>
      </div>
    `;
    container.appendChild(btn);
  });

  navegarPara('aulas_detalhe');
}

// ============================================================================
// 5. PRATIQUE • LETRAS ("E de ELEFANTE")
// ============================================================================
function abrirPratiqueLetras() {
  const grid = document.getElementById('alfabeto-grid');
  grid.innerHTML = '';

  ALFABETO_DADOS.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.className = `letra-tile ${item.vogal ? 'vogal' : ''} ${idx === appState.letraSelecionadaIdx ? 'ativa' : ''}`;
    btn.innerHTML = `${item.letra}<span>${item.letra.toLowerCase()}</span>`;
    btn.onclick = () => selecionarLetra(idx);
    grid.appendChild(btn);
  });

  atualizarCardLetra();
  navegarPara('pratique_letras');
}

function selecionarLetra(idx) {
  appState.letraSelecionadaIdx = idx;
  abrirPratiqueLetras();
  repetirAudioLetraAtual();
}

function atualizarCardLetra() {
  const item = ALFABETO_DADOS[appState.letraSelecionadaIdx];
  document.getElementById('letra-destaque-box').innerHTML = `${item.letra} <span>${item.letra.toLowerCase()}</span>`;
  document.getElementById('letra-destaque-tipo').textContent = item.vogal ? 'VOGAL' : 'CONSOANTE';
  document.getElementById('letra-destaque-exemplo').textContent = item.exemplo;
}

function repetirAudioLetraAtual() {
  const item = ALFABETO_DADOS[appState.letraSelecionadaIdx];
  const textoLimpo = item.exemplo.replace(/[^\p{L}\p{N}\s]/gu, '').trim();
  falarTexto(textoLimpo);
}

// ============================================================================
// 6. PRATIQUE • PALAVRAS (LÊ PALAVRA + FRASE QUE ACOMPANHA)
// ============================================================================
function abrirPratiquePalavras() {
  const grid = document.getElementById('palavras-grid');
  grid.innerHTML = '';

  PALAVRAS_COTIDIANO.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.className = `palavra-card ${idx === appState.palavraSelecionadaIdx ? 'ativa' : ''}`;
    btn.innerHTML = `
      <span class="palavra-card-emoji">${item.emoji}</span>
      <div>
        <p class="palavra-card-nome">${item.palavra}</p>
        <p class="palavra-card-sil">${item.silabas}</p>
      </div>
    `;
    btn.onclick = () => selecionarPalavra(idx);
    grid.appendChild(btn);
  });

  atualizarCardPalavra();
  navegarPara('pratique_palavras');
}

function selecionarPalavra(idx) {
  appState.palavraSelecionadaIdx = idx;
  abrirPratiquePalavras();
  repetirAudioPalavraAtual();
}

function atualizarCardPalavra() {
  const item = PALAVRAS_COTIDIANO[appState.palavraSelecionadaIdx];
  document.getElementById('palavra-destaque-emoji').textContent = item.emoji;
  document.getElementById('palavra-destaque-nome').textContent = item.palavra;
  document.getElementById('palavra-destaque-silabas').textContent = item.silabas;
  document.getElementById('palavra-destaque-frase').textContent = item.frase;
}

function repetirAudioPalavraAtual() {
  const item = PALAVRAS_COTIDIANO[appState.palavraSelecionadaIdx];
  falarTexto(`${item.palavra}. ${item.frase}`);
}

// ============================================================================
// 7. PRATIQUE • LEITURA GUIADA COM SUBLINHADO SINCRONIZADO
// ============================================================================
function abrirPratiqueLeitura() {
  pararLeituraGuiada();
  renderizarAbasLeitura();
  renderizarFraseLeitura(-1, -1);
  navegarPara('pratique_leitura');
}

function renderizarAbasLeitura() {
  const tabs = document.getElementById('leitura-seletor-frases');
  tabs.innerHTML = '';
  FRASES_LEITURA_GUIADA.forEach((f, idx) => {
    const btn = document.createElement('button');
    btn.className = `frase-tab ${idx === appState.fraseLeituraIdx ? 'ativa' : ''}`;
    btn.textContent = `Frase ${idx + 1}`;
    btn.onclick = () => {
      pararLeituraGuiada();
      appState.fraseLeituraIdx = idx;
      renderizarAbasLeitura();
      renderizarFraseLeitura(-1, -1);
    };
    tabs.appendChild(btn);
  });
}

function renderizarFraseLeitura(palavraAtivaIdx, silabaAtivaIdx) {
  const frase = FRASES_LEITURA_GUIADA[appState.fraseLeituraIdx];
  document.getElementById('leitura-frase-titulo').textContent = frase.titulo;

  const area = document.getElementById('leitura-palavras-container');
  area.innerHTML = '';

  frase.palavras.forEach((pObj, pIdx) => {
    const btn = document.createElement('button');
    btn.className = `palavra-leitura-btn ${palavraAtivaIdx === pIdx ? 'destacada' : ''}`;
    btn.onclick = () => {
      pararLeituraGuiada();
      falarTexto(pObj.texto);
    };

    pObj.silabas.forEach((sil, sIdx) => {
      const span = document.createElement('span');
      span.textContent = sil;
      if (palavraAtivaIdx === pIdx && silabaAtivaIdx === sIdx) {
        span.className = 'silaba-sublinhada';
      }
      btn.appendChild(span);
    });

    area.appendChild(btn);
  });
}

function iniciarLeituraGuiada() {
  pararLeituraGuiada();
  appState.leituraAtiva = true;

  document.getElementById('btn-iniciar-leitura').classList.add('hidden');
  document.getElementById('btn-parar-leitura').classList.remove('hidden');
  document.getElementById('leitura-status-texto').textContent = '🔊 Lendo em voz alta...';

  const frase = FRASES_LEITURA_GUIADA[appState.fraseLeituraIdx];
  falarTexto(frase.textoCompleto, 0.78);

  let tempo = 150;
  frase.palavras.forEach((pObj, pIdx) => {
    const passo = pObj.duracao / pObj.silabas.length;
    pObj.silabas.forEach((_, sIdx) => {
      const t = setTimeout(() => {
        if (appState.leituraAtiva) renderizarFraseLeitura(pIdx, sIdx);
      }, tempo);
      appState.leituraTimers.push(t);
      tempo += passo;
    });
  });

  const tFim = setTimeout(() => {
    pararLeituraGuiada();
    adicionarEstrelas(1, '⭐ Leitura acompanhada concluída!');
  }, tempo + 350);
  appState.leituraTimers.push(tFim);
}

function pararLeituraGuiada() {
  appState.leituraAtiva = false;
  appState.leituraTimers.forEach(clearTimeout);
  appState.leituraTimers = [];
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  const btnIni = document.getElementById('btn-iniciar-leitura');
  const btnParar = document.getElementById('btn-parar-leitura');
  if (btnIni && btnParar) {
    btnIni.classList.remove('hidden');
    btnParar.classList.add('hidden');
    document.getElementById('leitura-status-texto').textContent = 'Toque em Iniciar Leitura';
  }
  renderizarFraseLeitura(-1, -1);
}

// ============================================================================
// 8. PRATIQUE • GRAMÁTICA
// ============================================================================
function abrirPratiqueGramatica() {
  appState.gramaticaIdx = 0;
  appState.gramaticaAcertos = 0;
  appState.gramaticaRespondida = false;
  renderizarQuestaoGramatica();
  navegarPara('pratique_gramatica');
}

function ouvirPerguntaGramatica() {
  const q = QUIZ_GRAMATICA[appState.gramaticaIdx];
  if (q) falarTexto(q.audio);
}

function renderizarQuestaoGramatica() {
  const q = QUIZ_GRAMATICA[appState.gramaticaIdx];
  document.getElementById('gramatica-contador').textContent = `GRAMÁTICA (${appState.gramaticaIdx + 1}/${QUIZ_GRAMATICA.length})`;
  document.getElementById('gramatica-feedback-area').innerHTML = '';

  const area = document.getElementById('gramatica-quiz-area');
  area.innerHTML = `
    <div class="quiz-question-card">
      <p class="quiz-question-text">${q.pergunta}</p>
      <span class="quiz-highlight-pill">${q.destaque}</span>
    </div>
    <div class="quiz-options-list" id="gramatica-opcoes"></div>
  `;

  const opContainer = document.getElementById('gramatica-opcoes');
  q.opcoes.forEach((op) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = op;
    btn.onclick = () => responderGramatica(op, btn);
    opContainer.appendChild(btn);
  });

  falarTexto(q.audio);
}

function responderGramatica(opcao, btnClicado) {
  if (appState.gramaticaRespondida) return;
  appState.gramaticaRespondida = true;

  const q = QUIZ_GRAMATICA[appState.gramaticaIdx];
  const acertou = opcao === q.correta;

  document.querySelectorAll('#gramatica-opcoes .quiz-option-btn').forEach((b) => {
    if (b.textContent === q.correta) b.classList.add('correta');
    else if (b === btnClicado) b.classList.add('errada');
  });

  if (acertou) {
    appState.gramaticaAcertos++;
    adicionarEstrelas(1, '⭐ Acertou na Gramática!');
    falarTexto(`Muito bem! ${q.explicacao}`);
  } else {
    falarTexto(`Quase lá! ${q.explicacao}`);
  }

  const fb = document.getElementById('gramatica-feedback-area');
  fb.innerHTML = `
    <div class="feedback-card">
      <p class="feedback-txt">${acertou ? '✅ ' : '💡 '}${q.explicacao}</p>
      <button onclick="avancarGramatica()" class="btn-primary-full">
        ${appState.gramaticaIdx + 1 >= QUIZ_GRAMATICA.length ? 'Concluir Quiz' : 'Próxima Questão →'}
      </button>
    </div>
  `;
}

function avancarGramatica() {
  if (appState.gramaticaIdx + 1 >= QUIZ_GRAMATICA.length) {
    exibirToast(`🏆 Quiz finalizado: ${appState.gramaticaAcertos}/${QUIZ_GRAMATICA.length} acertos!`);
    navegarPara('pratique_inicial');
  } else {
    appState.gramaticaIdx++;
    appState.gramaticaRespondida = false;
    renderizarQuestaoGramatica();
  }
}

// ============================================================================
// 9. PRATIQUE • NÚMEROS E QUANTIDADES
// ============================================================================
function abrirPratiqueNumeros() {
  const lista = document.getElementById('numeros-lista');
  lista.innerHTML = '';

  NUMEROS_QUANTIDADES.forEach((item, idx) => {
    const emojisStr = item.emoji.repeat(item.numero);
    const btn = document.createElement('button');
    btn.className = `numero-row-btn ${idx === appState.numeroSelecionadoIdx ? 'ativo' : ''}`;
    btn.innerHTML = `
      <div class="numero-row-left">
        <span class="numero-badge-sm">${item.numero}</span>
        <span class="numero-extenso-txt">${item.extenso}</span>
      </div>
      <div class="numero-qtd-visual">${emojisStr}</div>
    `;
    btn.onclick = () => {
      appState.numeroSelecionadoIdx = idx;
      abrirPratiqueNumeros();
      repetirAudioNumeroAtual();
    };
    lista.appendChild(btn);
  });

  const atual = NUMEROS_QUANTIDADES[appState.numeroSelecionadoIdx];
  document.getElementById('num-destaque-algarismo').textContent = atual.numero;
  document.getElementById('num-destaque-extenso').textContent = atual.extenso;
  document.getElementById('num-destaque-emojis').textContent = atual.emoji.repeat(atual.numero);

  navegarPara('pratique_numeros');
}

function repetirAudioNumeroAtual() {
  const atual = NUMEROS_QUANTIDADES[appState.numeroSelecionadoIdx];
  falarTexto(atual.contagemAudio);
}

// ============================================================================
// 10. PRATIQUE • TESTE GERAL DE REVISÃO
// ============================================================================
function abrirPratiqueTeste() {
  appState.testeIdx = 0;
  appState.testeAcertos = 0;
  appState.testeRespondido = false;
  renderizarQuestaoTeste();
  navegarPara('pratique_teste');
}

function ouvirPerguntaTeste() {
  const q = QUESTOES_TESTE_GERAL[appState.testeIdx];
  if (q) falarTexto(q.audio);
}

function renderizarQuestaoTeste() {
  const q = QUESTOES_TESTE_GERAL[appState.testeIdx];
  const pct = ((appState.testeIdx + 1) / QUESTOES_TESTE_GERAL.length) * 100;

  document.getElementById('teste-contador').textContent = `TESTE • ${q.tema} (${appState.testeIdx + 1}/${QUESTOES_TESTE_GERAL.length})`;
  document.getElementById('teste-barra').style.width = `${pct}%`;
  document.getElementById('teste-footer-area').innerHTML = '';

  const area = document.getElementById('teste-quiz-area');
  area.innerHTML = `
    <div class="quiz-question-card">
      <p class="quiz-question-text">${q.pergunta}</p>
      <span class="quiz-highlight-pill">${q.destaque}</span>
    </div>
    <div class="quiz-options-grid2" id="teste-opcoes"></div>
  `;

  const opGrid = document.getElementById('teste-opcoes');
  q.opcoes.forEach((op) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = op;
    btn.onclick = () => responderTeste(op, btn);
    opGrid.appendChild(btn);
  });

  falarTexto(q.audio);
}

function responderTeste(opcao, btnClicado) {
  if (appState.testeRespondido) return;
  appState.testeRespondido = true;

  const q = QUESTOES_TESTE_GERAL[appState.testeIdx];
  const acertou = opcao === q.correta;

  document.querySelectorAll('#teste-opcoes .quiz-option-btn').forEach((b) => {
    if (b.textContent === q.correta) b.classList.add('correta');
    else if (b === btnClicado) b.classList.add('errada');
  });

  if (acertou) {
    appState.testeAcertos++;
    adicionarEstrelas(1, '⭐ Acertou na Revisão!');
    falarTexto('Parabéns! Resposta correta.');
  } else {
    falarTexto(`A resposta certa era ${q.correta}.`);
  }

  document.getElementById('teste-footer-area').innerHTML = `
    <button onclick="avancarTeste()" class="btn-primary-full" style="background-color:#EE7B46;">
      ${appState.testeIdx + 1 >= QUESTOES_TESTE_GERAL.length ? 'Finalizar Revisão' : 'Próxima Pergunta →'}
    </button>
  `;
}

function avancarTeste() {
  if (appState.testeIdx + 1 >= QUESTOES_TESTE_GERAL.length) {
    adicionarEstrelas(2, `🎉 Revisão concluída: ${appState.testeAcertos}/${QUESTOES_TESTE_GERAL.length} acertos! (+2 ⭐)`);
    navegarPara('pratique_inicial');
  } else {
    appState.testeIdx++;
    appState.testeRespondido = false;
    renderizarQuestaoTeste();
  }
}

// ============================================================================
// 11. NIVELAMENTO (AVALIAÇÃO DIAGNÓSTICA ADAPTATIVA)
// ============================================================================
function iniciarNivelamento() {
  appState.diagIdx = 0;
  appState.diagResultado = {
    letras_reconhecidas: [],
    numeros_reconhecidos: [],
    reconhece_silabas: false,
    le_palavras: false,
    le_frases: false,
    le_textos: false,
    nivel_sugerido: 'pre_silabico',
  };
  document.getElementById('diag-rodape').classList.remove('hidden');
  renderizarEtapaDiagnostico();
  navegarPara('nivelamento');
}

function renderizarEtapaDiagnostico() {
  const etapa = ETAPAS_DIAGNOSTICO[appState.diagIdx];
  const pct = ((appState.diagIdx + 1) / ETAPAS_DIAGNOSTICO.length) * 100;

  document.getElementById('diag-contador').textContent = `Nivelamento (${appState.diagIdx + 1}/${ETAPAS_DIAGNOSTICO.length})`;
  document.getElementById('diag-barra').style.width = `${pct}%`;

  const centro = document.getElementById('diag-conteudo-central');
  centro.innerHTML = `
    <button onclick="falarTexto('${etapa.instrucaoAudio}')" class="btn-ouvir-grande">
      <span>🔊</span>
      <span>Ouvir de novo</span>
    </button>
    ${etapa.instrucaoVisual ? `<p class="quiz-question-text">${etapa.instrucaoVisual}</p>` : ''}
    ${etapa.textoApoio ? `<div class="texto-apoio-box">${etapa.textoApoio}</div>` : ''}
    <div class="quiz-options-grid2" id="diag-opcoes"></div>
  `;

  const opGrid = document.getElementById('diag-opcoes');
  etapa.opcoes.forEach((op) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.style.minHeight = '84px';
    btn.style.fontSize = '22px';
    btn.textContent = op.texto;
    btn.onclick = () => registrarRespostaDiagnostico(op.correta);
    opGrid.appendChild(btn);
  });

  falarTexto(etapa.instrucaoAudio);
}

function registrarRespostaDiagnostico(acertou) {
  const etapa = ETAPAS_DIAGNOSTICO[appState.diagIdx];
  const res = appState.diagResultado;

  if (acertou) {
    if (etapa.categoria === 'letras') res.letras_reconhecidas.push(etapa.valorAlvo);
    if (etapa.categoria === 'numeros') res.numeros_reconhecidos.push(etapa.valorAlvo);
    if (etapa.categoria === 'silabas') res.reconhece_silabas = true;
    if (etapa.categoria === 'palavras') res.le_palavras = true;
    if (etapa.categoria === 'frases') res.le_frases = true;
    if (etapa.categoria === 'textos') res.le_textos = true;
  }

  const encerrarCedo = !acertou && ['silabas', 'palavras', 'frases'].includes(etapa.categoria);

  if (encerrarCedo || appState.diagIdx + 1 >= ETAPAS_DIAGNOSTICO.length) {
    finalizarDiagnostico();
  } else {
    appState.diagIdx++;
    renderizarEtapaDiagnostico();
  }
}

function finalizarDiagnostico() {
  const res = appState.diagResultado;
  let nivel = 'pre_silabico';
  if (res.le_textos) nivel = 'leitor_iniciante';
  else if (res.le_frases || res.le_palavras) nivel = 'alfabetico_inicial';
  else if (res.reconhece_silabas) nivel = 'silabico';

  res.nivel_sugerido = nivel;
  const info = NIVEL_INFO[nivel];

  document.getElementById('diag-rodape').classList.add('hidden');
  document.getElementById('diag-conteudo-central').innerHTML = `
    <div class="quiz-question-card" style="padding: 24px;">
      <span style="font-size: 44px;">🎓</span>
      <h2 style="font-size: 22px; font-weight: 900; margin: 8px 0;">Diagnóstico Concluído!</h2>
      <p style="font-size: 13px; font-weight: 700; color: #4B5563; margin-bottom: 14px;">
        Nível identificado: <strong>${info.titulo}</strong>
      </p>
      <button onclick="aplicarNivelNaHome('${nivel}')" class="btn-primary-full">
        Aplicar meu nível e ir para o Início
      </button>
    </div>
  `;

  falarTexto(`Diagnóstico concluído! Seu nível sugerido é ${info.titulo}.`);
}

function aplicarNivelNaHome(nivel) {
  const info = NIVEL_INFO[nivel];
  appState.moduloAtual = info.modulo;
  appState.progressoModulo = info.progresso;

  document.getElementById('home-modulo-nome').textContent = info.modulo;
  document.getElementById('home-modulo-porcentagem').textContent = `${info.progresso}%`;
  document.getElementById('home-modulo-barra').style.width = `${info.progresso}%`;

  const badge = document.getElementById('home-nivel-badge');
  badge.textContent = `✓ Nível: ${info.titulo}`;
  badge.classList.remove('hidden');

  adicionarEstrelas(3, `Nivelamento aplicado: ${info.titulo} (+3 ⭐)`);
  navegarPara('home');
}

// ============================================================================
// 12. MODAL DE PERFIL
// ============================================================================
function abrirModalPerfil() {
  document.getElementById('modal-descricao').textContent =
    `${appState.moduloAtual} (${appState.progressoModulo}%) • ${appState.estrelas} Estrelas conquistadas.`;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function fecharModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}