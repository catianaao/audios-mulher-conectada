// Categorias e Lista de Áudios - Mulher Conectada
const CATEGORIES = [
  {
    id: "todos",
    name: "Todos os Áudios",
    icon: "✦"
  },
  {
    id: "despertar",
    name: "Despertar Matinal",
    icon: "☀️"
  },
  {
    id: "reprogramacao",
    name: "Quebra de Padrões & Contratos",
    icon: "✨"
  },
  {
    id: "corpo",
    name: "Corpo & Psicossomática",
    icon: "🌿"
  },
  {
    id: "sono",
    name: "Noite & Sono",
    icon: "🌙"
  }
];

const AUDIOS_DATA = [
  {
    id: 1,
    title: "Despertar Matinal",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Ativação vibracional & clareza para o novo dia",
    src: "áudios/Bom dia, Ativação Vibracional.m4a",
    duration: "02:51",
    defaultLoop: false,
    available: true,
    lyrics: [
      { time: 0, text: "Bom dia!" },
      { time: 2, text: "Antes de começar, reserve estes próximos minutos para você." },
      { time: 7, text: "Sente-se confortavelmente, apoie os pés no chão e perceba o contato do seu corpo com o ambiente." },
      { time: 14, text: "Enquanto você escuta a minha voz, permita que sua atenção desperte para o momento presente." },
      { time: 20, text: "Observe os sons ao seu redor, sinta seu corpo, reconheça:" },
      { time: 26, text: "Um novo dia começou e você está aqui." },
      { time: 30, text: "Diga mentalmente: Eu estou presente. Eu posso escolher como quero conduzir o meu dia." },
      { time: 37, text: "Agora, alongue suavemente a coluna, relaxe os ombros e abra espaço no peito." },
      { time: 45, text: "Perceba seu corpo e como sua postura participa da maneira como você experimenta o ambiente." },
      { time: 54, text: "Inspire tranquilamente pelo nariz e solte o ar devagar." },
      { time: 61, text: "Agora, vamos despertar a sua atenção por meio de algumas perguntas." },
      { time: 65, text: "Não precisa encontrar respostas imediatamente. Apenas permita-se explorar novas possibilidades." },
      { time: 73, text: "O que está disponível para mim hoje que ainda não percebi?" },
      { time: 78, text: "Que novas escolhas posso fazer quando não ajo automaticamente pelos padrões de ontem?" },
      { time: 86, text: "Qual atitude consciente pode aproximar a minha vida daquilo que desejo construir?" },
      { time: 92, text: "Como posso viver este dia com mais presença, confiança e abertura?" },
      { time: 100, text: "Perceba: aquilo para o qual direcionamos nossa atenção influencia o que notamos, reconhecemos e escolhemos." },
      { time: 109, text: "E cada nova experiência pode se tornar uma oportunidade de aprendizagem." },
      { time: 115, text: "Coloque uma das mãos sobre o peito, sinta sua respiração, reconheça a vida acontecendo em você." },
      { time: 124, text: "E dê este comando: corpo, mente e consciência, vamos caminhar em integração." },
      { time: 133, text: "Eu me permito aprender, mudar, escolher e construir." },
      { time: 139, text: "Não preciso controlar tudo. Posso participar ativamente da minha própria história." },
      { time: 147, text: "Agora, respire mais uma vez, suavize o rosto, sorria e prepare-se para levantar." },
      { time: 157, text: "Eu ativo minha vida. Hoje é um novo dia. E eu estou aqui para vivê-lo." },
      { time: 165, text: "Bom dia! ✨" }
    ]
  },
  {
    id: 2,
    title: "Eu Sou Capaz",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Autoconfiança & poder interior",
    src: "áudios/2- Eu sou capaz.m4a",
    duration: "05:07",
    defaultLoop: false,
    available: false,
    releaseDate: "2026-11-27T00:00:00-03:00", // Libera automaticamente dia 27/11
    releaseDateLabel: "27 de Novembro",
    lyrics: [
      { time: 0, text: "Bom dia!" },
      { time: 2, text: "Pelos próximos minutos, esse tempo é só seu." },
      { time: 5, text: "Feche os olhos, se puder." },
      { time: 8, text: "Inspire pelo nariz, bem devagar..." },
      { time: 13, text: "E solte pela boca, soltando os ombros." },
      { time: 17, text: "De novo: inspire..." },
      { time: 21, text: "...e solte." },
      { time: 24, text: "Agora perceba: você acordou. Você chegou até aqui." },
      { time: 29, text: "E antes mesmo de o dia começar, já escolheu cuidar da sua mente." },
      { time: 34, text: "Isso já diz muito sobre você." },
      { time: 38, text: "Vou te contar uma coisa que muda a forma de ver a si mesma:" },
      { time: 42, text: "O seu cérebro não é fixo. Ele é vivo." },
      { time: 47, text: "Existe um nome para isso: Neuroplasticidade." },
      { time: 51, text: "É a capacidade que o cérebro tem de criar novas conexões e de mudar a sua própria estrutura, em qualquer idade." },
      { time: 60, text: "Pense numa trilha no meio do mato: quanto mais você passa por ela, mais larga e fácil ela fica." },
      { time: 68, text: "E o caminho que você deixa de usar vai sendo coberto pelo mato." },
      { time: 74, text: "Os seus pensamentos funcionam assim: aquele 'eu não consigo', repetido por anos, virou uma estrada larga." },
      { time: 82, text: "Não é porque é verdade. É porque foi muito percorrida." },
      { time: 87, text: "Então eu te pergunto: qual é a trilha que você mais tem percorrido?" },
      { time: 93, text: "A boa notícia é que trilha nova se abre com repetição, atenção e emoção." },
      { time: 99, text: "E é exatamente isso que a gente vai fazer agora." },
      { time: 102, text: "Vou falar uma frase e você repete comigo — em voz alta ou só por dentro, mas sentindo:" },
      { time: 110, text: "Eu sou capaz." },
      { time: 114, text: "Eu sou capaz." },
      { time: 117, text: "Eu sou capaz de aprender, de mudar e de recomeçar quantas vezes precisar." },
      { time: 125, text: "Percebeu algo no corpo quando disse isso? Uma resistência? Um aperto? Ou um alívio?" },
      { time: 134, text: "Qualquer reação está certa. Ela só mostra onde a trilha antiga ainda está forte — e é ali que o trabalho acontece." },
      { time: 142, text: "Agora, deixe as perguntas trabalharem. Não precisa responder. Apenas solte e permita que a informação venha à tona:" },
      { time: 150, text: "Se eu realmente soubesse que sou capaz, o que eu faria hoje de diferente?" },
      { time: 156, text: "Qual foi uma vez em que eu duvidei de mim e, mesmo assim, consegui?" },
      { time: 162, text: "Que força eu já tenho aqui dentro e ainda não estou usando?" },
      { time: 167, text: "Se o medo não estivesse no comando, qual seria o meu próximo passo?" },
      { time: 172, text: "Continue de olhos fechados. Agora imagine o seu dia de hoje — não o dia perfeito, o dia real." },
      { time: 179, text: "Veja aquela situação que costuma te tirar do eixo: a conversa difícil, a decisão adiada, a tarefa que você vem empurrando..." },
      { time: 188, text: "E veja você ali: com os ombros abertos, a respiração tranquila, a voz firme." },
      { time: 194, text: "Onde essa confiança aparece no seu corpo? No peito? Na barriga? Nas mãos?" },
      { time: 200, text: "Fique com essa sensação." },
      { time: 202, text: "Quando você imagina com detalhes e com emoção, o cérebro ativa áreas parecidas com as de uma experiência real." },
      { time: 210, text: "Você está treinando agora, antes de o dia começar." },
      { time: 214, text: "Agora vem a parte que faz a diferença: pensar sozinho não muda nada." },
      { time: 219, text: "Qual é o menor passo que você pode dar hoje? Um passo tão pequeno que seria difícil dizer não. Escolha agora." },
      { time: 230, text: "E quando a insegurança aparecer — porque ela vai aparecer —, você vai respirar, lembrar que é capaz e dar esse passo mesmo assim." },
      { time: 241, text: "A confiança não vem antes da ação. Ela é construída com a ação." },
      { time: 247, text: "Cada passo pequeno manda um recado ao seu cérebro: 'Isso é possível para mim'." },
      { time: 254, text: "Para fechar, repita comigo:" },
      { time: 256, text: "Eu sou capaz." },
      { time: 257, text: "Eu confio no meu processo." },
      { time: 260, text: "Eu aprendo a cada dia." },
      { time: 263, text: "O meu cérebro está se moldando a favor da minha evolução." },
      { time: 267, text: "Eu sou capaz. E hoje eu vou agir como alguém que sabe disso." },
      { time: 272, text: "Inspire fundo mais uma vez..." },
      { time: 276, text: "E ao soltar o ar, volte devagar para este lugar. Mexa os dedos das mãos, dos pés... e abra os olhos quando sentir que é hora." },
      { time: 288, text: "Repetir é o que transforma. Cada vez que você volta aqui, essa trilha fica mais forte." },
      { time: 295, text: "Agora, viva o seu dia." },
      { time: 298, text: "Você é capaz. ✨" }
    ]
  },
  {
    id: 3,
    title: "Eu Me Permito Receber",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Merecimento, receptividade & comandos subliminares",
    src: "áudios/3- Eu me permito receber.m4a",
    duration: "04:33",
    defaultLoop: false,
    available: false,
    releaseDate: "2026-12-04T00:00:00-03:00", // Libera automaticamente dia 04/12
    releaseDateLabel: "04 de Dezembro",
    subliminalNote: "🎧 Contém frequências e comandos subliminares de fundo. Ouça de preferência com fones de ouvido.",
    lyrics: [
      { time: 0, text: "Bom dia!" },
      { time: 2, text: "Vamos começar pelas mãos?" },
      { time: 4, text: "Feche as duas mãos com força, como quem segura algo que não quer largar." },
      { time: 10, text: "Perceba o braço, o ombro, o maxilar... Quando uma parte do corpo se fecha, o resto costuma acompanhar." },
      { time: 17, text: "Agora abra as mãos devagar, com as palmas para cima." },
      { time: 22, text: "Sinta a diferença." },
      { time: 24, text: "Inspire... e solte o ar mais devagar do que entrou." },
      { time: 31, text: "Hoje o tema é receber:" },
      { time: 34, text: "Um elogio, uma ajuda, uma oportunidade, um descanso..." },
      { time: 40, text: "Muita gente tem dificuldade nisso. E quase nunca é por falta de merecimento: é por hábito." },
      { time: 46, text: "O cérebro vive fazendo previsões com base no que você já viveu. Como recebe informação demais, ele filtra:" },
      { time: 53, text: "Dá atenção ao que acha que importa para você e deixa o resto passar despercebido. Isso se chama atenção seletiva." },
      { time: 60, text: "Quando a gente passa muito tempo em alerta, esperando o pior, o filtro aprende a deixar passar o que é ameaça e a barrar o que é bom." },
      { time: 69, text: "E o corpo participa: ombros altos, maxilar travado, respiração curta... O cérebro lê isso como: proteja-se. E não como: receba." },
      { time: 78, text: "Então eu te pergunto: o que o seu corpo faz quando algo bom chega? Ele abre ou se contrai?" },
      { time: 86, text: "Solte o maxilar. Deixe a língua descansar. Ombros longe das orelhas. Mantenha as mãos abertas." },
      { time: 94, text: "Agora repita comigo — em voz alta ou só por dentro, mas sentindo:" },
      { time: 99, text: "Eu me permito receber." },
      { time: 101, text: "Eu me permito receber." },
      { time: 104, text: "Eu me permito receber ajuda, reconhecimento e boas oportunidades, com gratidão." },
      { time: 112, text: "Percebeu algo no corpo? Uma resistência? Um aperto? Ou um alívio?" },
      { time: 117, text: "Qualquer reação está certa. Ela só mostra onde o hábito de se proteger ainda é forte." },
      { time: 124, text: "Agora, deixe as perguntas trabalharem. Não precisa responder. Apenas solte e permita que a informação venha à tona:" },
      { time: 134, text: "O que a vida já me ofereceu e eu deixei passar sem notar?" },
      { time: 139, text: "O que se abriria na minha vida se eu parasse de recusar o que é bom?" },
      { time: 144, text: "Quem eu seria se receber fosse tão natural quanto respirar?" },
      { time: 149, text: "Que parte de mim aprendeu que receber tem um preço?" },
      { time: 154, text: "O que eu poderia viver hoje se eu me permitisse aceitar mais do que eu acho que mereço?" },
      { time: 161, text: "Se uma porta já estivesse aberta para mim agora, o que eu faria ao atravessá-la?" },
      { time: 168, text: "Se eu pudesse receber sem culpa, o que eu aceitaria hoje?" },
      { time: 173, text: "Continue de olhos fechados. Agora imagine o seu dia:" },
      { time: 177, text: "Alguém te faz um elogio, oferece ajuda ou uma oportunidade aparece..." },
      { time: 183, text: "E veja você ali: de corpo aberto, respiração tranquila, agradecendo de verdade — sem diminuir, sem desviar o assunto." },
      { time: 194, text: "Onde essa abertura aparece no seu corpo? No peito? Nas mãos? No rosto?" },
      { time: 202, text: "Fique com essa sensação." },
      { time: 204, text: "Agora vem a parte que faz diferença: hoje, uma vez, você vai aceitar sem recusar." },
      { time: 212, text: "Pode ser um elogio, uma ajuda ou uma pausa. Escolha agora qual vai ser." },
      { time: 219, text: "E quando o impulso de recusar aparecer, respire, abra as mãos e diga apenas: Aceito. Com gratidão." },
      { time: 230, text: "Cada vez que você recebe, o cérebro registra: isso é seguro para mim." },
      { time: 235, text: "Para fechar, repita comigo:" },
      { time: 238, text: "Eu mereço o que é bom e eu aceito." },
      { time: 242, text: "O meu corpo está aberto para o que vem." },
      { time: 245, text: "Eu recebo com leveza e sem culpa." },
      { time: 250, text: "Inspire fundo mais uma vez..." },
      { time: 255, text: "E ao soltar o ar, volte devagar para este lugar. Mexa os dedos das mãos, dos pés... e abra os olhos quando sentir que é hora." },
      { time: 265, text: "Hoje, deixe as mãos abertas." },
      { time: 268, text: "Bom dia! ✨" }
    ]
  },
  {
    id: 4,
    title: "Eu Escolho a Abundância",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Mentalidade e escolhas conscientes",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  },
  {
    id: 5,
    title: "Eu Libero o Controle",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Flexibilidade emocional & fluidez",
    src: "",
    duration: "--:--",
    defaultLoop: false,
    available: false,
    lyrics: []
  },
  {
    id: 20,
    title: "Eu Me Libero (Da Defesa à Soberania)",
    category: "reprogramacao",
    categoryLabel: "Quebra de Padrões & Contratos",
    subtitle: "Elaboração de mandatos familiares e escassez aprendida",
    src: "áudios/Eu me Libero.m4a",
    duration: "01:45",
    defaultLoop: false,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    subliminalNote: "🎧 Contém frequências e comandos subliminares de fundo. Ouça de preferência com fones de ouvido.",
    lyrics: [
      { time: 0, text: "Recite junto comigo:" },
      { time: 3, text: "Que eu possa elaborar o que em mim ainda se repete em silêncio..." },
      { time: 8, text: "...aquilo que foi herdado sem escolha." },
      { time: 13, text: "Que eu reconheça as identificações antigas, os mandatos familiares e os discursos culturais..." },
      { time: 20, text: "...que ligaram o desejar à culpa, o merecer ao excesso e o crescer à ruptura com quem me constituiu." },
      { time: 30, text: "Que eu compreenda que meu cérebro aprendeu a antecipar a escassez e o perigo..." },
      { time: 36, text: "...e que essas expectativas, úteis um dia, hoje se repetem sem que eu as escolha." },
      { time: 43, text: "Que as defesas que me protegeram do medo e da vergonha possam se afrouxar com segurança..." },
      { time: 50, text: "...e que a memória deixe de ser repetição automática para ser reconsolidada com um novo sentido." },
      { time: 58, text: "Que eu possa sentir o que antes só se defendia, porque é o afeto que dá direção ao meu desejo..." },
      { time: 67, text: "...e que o meu sistema de busca e curiosidade volte a se orientar ao que quero construir, e não apenas ao que preciso evitar." },
      { time: 76, text: "Que novas experiências, repetidas e sustentadas, atualizem o que aprendi..." },
      { time: 83, text: "...e que meus recursos — materiais, simbólicos e afetivos — circulem sem se cristalizar em rigidez, compulsão ou evitação." },
      { time: 93, text: "E que o crescer não apague minha história..." },
      { time: 97, text: "...mas transforme o que antes me prendia em posição de sujeito. ✨" }
    ]
  },
  {
    id: 21,
    title: "Ressignificação: 'Tudo o que vem fácil, vai fácil'",
    category: "reprogramacao",
    categoryLabel: "Quebra de Padrões & Contratos",
    subtitle: "Desconstruindo crenças de escassez e sofrimento no receber",
    src: "",
    duration: "--:--",
    defaultLoop: false,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    lyrics: []
  },
  {
    id: 22,
    title: "Ressignificação: 'Quem muito ri, muito chora'",
    category: "reprogramacao",
    categoryLabel: "Quebra de Padrões & Contratos",
    subtitle: "Liberação do medo da alegria, do sucesso e da celebração",
    src: "",
    duration: "--:--",
    defaultLoop: false,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    lyrics: []
  },
  {
    id: 23,
    title: "Quebra de Contratos Inconscientes de Lealdade",
    category: "reprogramacao",
    categoryLabel: "Quebra de Padrões & Contratos",
    subtitle: "Crescer e prosperar sem trair quem veio antes",
    src: "",
    duration: "--:--",
    defaultLoop: false,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    lyrics: []
  },
  {
    id: 6,
    title: "Eu Reconheço Meu Valor",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Autoestima, presença e amor-próprio",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  },
  {
    id: 7,
    title: "Eu Ativo Minha Coragem",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Iniciativa, foco e ação",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  },
  {
    id: 8,
    title: "Eu Acolho Minhas Emoções",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Autorregulação e harmonia interna",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  },
  {
    id: 9,
    title: "Eu Reprogramo Meus Hábitos",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Aprendizagem e neuroplasticidade",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  },
  {
    id: 11,
    title: "Alívio de Dores de Cabeça & Tensão",
    category: "corpo",
    categoryLabel: "Corpo & Psicossomática",
    subtitle: "Liberação de estresse e sobrecarga mental",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui", // Link de checkout / compra
    lyrics: []
  },
  {
    id: 12,
    title: "Relaxamento Físico & Escuta Corporal",
    category: "corpo",
    categoryLabel: "Corpo & Psicossomática",
    subtitle: "Desbloqueio de nós musculares e somatização",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    lyrics: []
  },
  {
    id: 13,
    title: "Descompressão Cervical & Ombros",
    category: "corpo",
    categoryLabel: "Corpo & Psicossomática",
    subtitle: "Alívio do peso do dia e da rigidez emocional",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    lyrics: []
  },
  {
    id: 10,
    title: "Eu Encerro Meu Dia",
    category: "sono",
    categoryLabel: "Noite & Sono",
    subtitle: "Desaceleração e preparação para o sono reparador",
    src: "",
    duration: "--:--",
    defaultLoop: true,
    available: false,
    lyrics: []
  }
];

// Elementos do DOM
const audioElement = document.getElementById('audioElement');
const categoriesNav = document.getElementById('categoriesNav');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const currentCategoryPill = document.getElementById('currentCategoryPill');
const audiosGrid = document.getElementById('audiosGrid');
const bottomPlayer = document.getElementById('bottomPlayer');
const playerThumb = document.getElementById('playerThumb');
const playerTitle = document.getElementById('playerTitle');
const playerSubtitle = document.getElementById('playerSubtitle');
const btnMainPlay = document.getElementById('btnMainPlay');
const mainPlayIcon = document.getElementById('mainPlayIcon');
const btnLoop = document.getElementById('btnLoop');
const btnLyrics = document.getElementById('btnLyrics');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const totalDurationEl = document.getElementById('totalDuration');

// Modal de Letras
const lyricsModal = document.getElementById('lyricsModal');
const lyricsBackdrop = document.getElementById('lyricsBackdrop');
const btnCloseLyrics = document.getElementById('btnCloseLyrics');
const lyricsTrackTitle = document.getElementById('lyricsTrackTitle');
const lyricsScrollArea = document.getElementById('lyricsScrollArea');

// Estado
let selectedCategory = "todos";
let currentTrackIndex = -1;
let isPlaying = false;
let isLoop = false;
let currentLyricElements = [];
let activeLyricIndex = -1;

// Renderizar Menu de Categorias
function renderCategories() {
  categoriesNav.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `category-pill ${cat.id === selectedCategory ? 'active' : ''}`;
    btn.innerHTML = `<span class="cat-icon">${cat.icon}</span> ${cat.name}`;
    btn.addEventListener('click', () => {
      selectedCategory = cat.id;
      if (currentCategoryPill) {
        currentCategoryPill.textContent = cat.name;
      }
      // Fecha a gaveta no celular após escolher o tema
      if (categoriesNav.classList.contains('open')) {
        categoriesNav.classList.remove('open');
        menuToggleBtn.classList.remove('active');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
      }
      renderCategories();
      renderGrid();
    });
    categoriesNav.appendChild(btn);
  });
}

// Controle do Menu Hambúrguer (Mobile)
if (menuToggleBtn) {
  menuToggleBtn.addEventListener('click', () => {
    const isOpen = categoriesNav.classList.toggle('open');
    menuToggleBtn.classList.toggle('active', isOpen);
    menuToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Checar se algum áudio já atingiu a data de liberação automática
// (ou se está rodando localmente no seu computador para você pré-visualizar antes de publicar)
function isAudioUnlocked(item) {
  // Se estiver abrindo o arquivo localmente no computador, libera todos os que têm arquivo gravado
  const isLocalPreview = window.location.protocol === 'file:' || 
                         window.location.hostname === 'localhost' || 
                         window.location.hostname === '127.0.0.1';
  if (isLocalPreview && item.src) return true;

  if (item.available) return true;
  if (item.releaseDate) {
    const now = new Date();
    const release = new Date(item.releaseDate);
    if (now >= release) {
      return true;
    }
  }
  return false;
}

// Renderizar Grade de Cards
function renderGrid() {
  audiosGrid.innerHTML = '';

  const filtered = AUDIOS_DATA.filter(item => {
    if (selectedCategory === "todos") return true;
    return item.category === selectedCategory;
  });

  filtered.forEach((item) => {
    const realIndex = AUDIOS_DATA.findIndex(a => a.id === item.id);
    const card = document.createElement('div');
    const unlocked = isAudioUnlocked(item);
    const isCurrentActive = currentTrackIndex === realIndex && isPlaying;
    
    card.className = `audio-card ${unlocked ? '' : 'is-coming-soon'} ${isCurrentActive ? 'active' : ''}`;
    card.id = `card-${realIndex}`;

    // Status / Badges no topo do Card
    let topBadgeHtml = '';
    const isLocalPreview = window.location.protocol === 'file:' || 
                           window.location.hostname === 'localhost' || 
                           window.location.hostname === '127.0.0.1';

    if (item.isPremium) {
      topBadgeHtml = isLocalPreview && item.src 
        ? `<span class="card-status-badge badge-ready">👑 Teste Liberado</span>`
        : `<span class="card-status-badge badge-premium">👑 Exclusivo</span>`;
    } else if (!unlocked) {
      if (item.releaseDateLabel) {
        topBadgeHtml = `<span class="card-status-badge badge-soon">📅 Em ${item.releaseDateLabel}</span>`;
      } else {
        topBadgeHtml = `<span class="card-status-badge badge-soon">✨ Em breve</span>`;
      }
    } else if (item.defaultLoop) {
      topBadgeHtml = `<span class="card-status-badge badge-loop">🔁 Repetição</span>`;
    } else {
      topBadgeHtml = `<span class="card-status-badge badge-ready">Ativo</span>`;
    }

    const showLock = item.isPremium && !(isLocalPreview && item.src);

    const playBtnIcon = showLock
      ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg>`
      : (isCurrentActive 
          ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
          : '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>');

    let durationLabel = 'Áudio em produção';
    if (showLock) {
      durationLabel = '👑 Assinatura • Desbloquear';
    } else if (unlocked) {
      durationLabel = item.duration;
    } else if (item.releaseDateLabel) {
      durationLabel = `Liberação em ${item.releaseDateLabel}`;
    }

    card.innerHTML = `
      ${topBadgeHtml}
      <button class="card-play-btn ${showLock ? 'card-lock-btn' : ''}" aria-label="${showLock ? 'Desbloquear' : 'Tocar'} ${item.title}">
        ${playBtnIcon}
      </button>
      <div class="card-meta-tag">${item.categoryLabel}</div>
      <div class="card-title">${item.title}</div>
      <div class="card-subtitle">${item.subtitle}</div>
      <div class="card-duration">${durationLabel}</div>
    `;

    card.addEventListener('click', () => {
      // Se tiver arquivo de áudio carregado e estiver desbloqueado, toca direto!
      if (unlocked && item.src) {
        playTrack(realIndex);
        return;
      }
      if (item.isPremium) {
        showPremiumModal(item);
        return;
      }
      if (!unlocked || !item.src) {
        showComingSoonToast(item.title, item.releaseDateLabel);
        return;
      }
      playTrack(realIndex);
    });

    audiosGrid.appendChild(card);
  });
}

// Toast suave para "Em Breve"
function showComingSoonToast(title, releaseDateLabel) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  if (releaseDateLabel) {
    toast.innerHTML = `📅 O áudio <strong>"${title}"</strong> será liberado no dia <strong>${releaseDateLabel}</strong>! 🌸`;
  } else {
    toast.innerHTML = `🌸 O áudio <strong>"${title}"</strong> estará disponível em breve!`;
  }
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}

// Modal Informativo para Áudios Exclusivos / Psicossomáticos
function showPremiumModal(item) {
  const modal = document.createElement('div');
  modal.className = 'premium-modal';
  modal.innerHTML = `
    <div class="premium-backdrop"></div>
    <div class="premium-card">
      <div class="premium-icon">👑</div>
      <span class="premium-tag">EXCLUSIVO • ÁUDIO PREMIUM</span>
      <h3>${item.title}</h3>
      <p class="premium-desc">${item.subtitle}</p>
      
      <div class="premium-note">
        <strong>💡 Lembrete Importante de Cuidado:</strong><br>
        Práticas integrativas auxiliam muito em dores decorrentes de estresse, tensão acumulada e estados emocionais. Lembre-se sempre de investigar a causa física (como hidratação, postura e consulta médica).
      </div>

      <div class="premium-status-box">
        🛠️ <em>Este áudio faz parte da área exclusiva para alunas e assinantes.</em>
      </div>

      <div class="premium-actions">
        <button class="btn-buy" onclick="window.open('${item.buyUrl}', '_blank')">
          👑 Desbloquear com Assinatura
        </button>
        <button class="btn-close-premium">Voltar</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('open'), 10);

  const closeFn = () => {
    modal.classList.remove('open');
    setTimeout(() => modal.remove(), 300);
  };

  modal.querySelector('.premium-backdrop').addEventListener('click', closeFn);
  modal.querySelector('.btn-close-premium').addEventListener('click', closeFn);
}

// Tocar faixa selecionada
function playTrack(index) {
  if (currentTrackIndex === index) {
    togglePlayPause();
    return;
  }

  currentTrackIndex = index;
  const track = AUDIOS_DATA[index];

  audioElement.src = track.src;
  audioElement.loop = track.defaultLoop;
  isLoop = track.defaultLoop;
  updateLoopUI();

  playerTitle.textContent = track.title;
  playerSubtitle.textContent = track.subtitle;
  lyricsTrackTitle.textContent = track.title;

  audioElement.play().then(() => {
    setPlayState(true);
  }).catch(err => {
    console.error("Erro ao reproduzir áudio:", err);
  });

  renderLyrics(track.lyrics, track.subliminalNote);
  updateActiveCards();
}

// Alternar Play / Pause
function togglePlayPause() {
  if (currentTrackIndex === -1) {
    const firstAvailable = AUDIOS_DATA.findIndex(a => isAudioUnlocked(a) && a.src);
    if (firstAvailable !== -1) playTrack(firstAvailable);
    return;
  }

  if (audioElement.paused) {
    audioElement.play();
    setPlayState(true);
  } else {
    audioElement.pause();
    setPlayState(false);
  }
}

function setPlayState(playing) {
  isPlaying = playing;
  if (playing) {
    mainPlayIcon.innerHTML = `
      <rect x="6" y="4" width="4" height="16"></rect>
      <rect x="14" y="4" width="4" height="16"></rect>
    `;
    playerThumb.classList.add('playing');
  } else {
    mainPlayIcon.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    playerThumb.classList.remove('playing');
  }
  updateActiveCards();
}

function updateActiveCards() {
  AUDIOS_DATA.forEach((item, idx) => {
    const card = document.getElementById(`card-${idx}`);
    if (!card) return;
    const playBtnSvg = card.querySelector('.card-play-btn svg');
    if (idx === currentTrackIndex && isPlaying) {
      card.classList.add('active');
      playBtnSvg.innerHTML = `
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      `;
    } else {
      card.classList.remove('active');
      playBtnSvg.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    }
  });
}

// Alternar Repetição (Loop)
btnLoop.addEventListener('click', () => {
  isLoop = !isLoop;
  audioElement.loop = isLoop;
  updateLoopUI();
});

function updateLoopUI() {
  if (isLoop) {
    btnLoop.classList.add('active');
  } else {
    btnLoop.classList.remove('active');
  }
}

// Atualização de Progresso e Tempo
audioElement.addEventListener('timeupdate', () => {
  if (!audioElement.duration) return;
  const curr = audioElement.currentTime;
  const dur = audioElement.duration;
  
  const pct = (curr / dur) * 100;
  progressFill.style.width = `${pct}%`;
  currentTimeEl.textContent = formatTime(curr);
  totalDurationEl.textContent = formatTime(dur);

  syncLyrics(curr);
});

audioElement.addEventListener('loadedmetadata', () => {
  totalDurationEl.textContent = formatTime(audioElement.duration);
});

audioElement.addEventListener('ended', () => {
  if (!isLoop) {
    setPlayState(false);
  }
});

// Clique na barra de progresso
progressBar.addEventListener('click', (e) => {
  if (!audioElement.duration) return;
  const rect = progressBar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = clickX / rect.width;
  audioElement.currentTime = pct * audioElement.duration;
});

function formatTime(seconds) {
  if (isNaN(seconds)) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

// =========================================
// Sincronização de Letras Estilo Spotify
// =========================================
function renderLyrics(lyrics, subliminalNote) {
  lyricsScrollArea.innerHTML = '';
  currentLyricElements = [];
  activeLyricIndex = -1;

  // Se houver nota especial / subliminar da autora, adiciona no topo
  if (subliminalNote) {
    const noteEl = document.createElement('div');
    noteEl.className = 'subliminal-banner';
    noteEl.innerHTML = subliminalNote;
    lyricsScrollArea.appendChild(noteEl);
  }

  if (!lyrics || lyrics.length === 0) {
    lyricsScrollArea.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); margin-top: 60px; font-size: 1.1rem; line-height: 1.8;">
        🌸 Em breve a letra sincronizada deste áudio estará disponível aqui!
      </div>
    `;
    return;
  }

  lyrics.forEach((line) => {
    const el = document.createElement('div');
    el.className = 'lyric-line';
    el.textContent = line.text;
    el.dataset.time = line.time;

    // Clicar na frase pula o áudio direto para ela (estilo Spotify)
    el.addEventListener('click', () => {
      audioElement.currentTime = line.time;
      if (audioElement.paused) audioElement.play();
    });

    lyricsScrollArea.appendChild(el);
    currentLyricElements.push({ el, time: line.time });
  });
}

function syncLyrics(currentTime) {
  if (currentLyricElements.length === 0) return;

  let indexToHighlight = -1;
  for (let i = 0; i < currentLyricElements.length; i++) {
    if (currentTime >= currentLyricElements[i].time) {
      indexToHighlight = i;
    } else {
      break;
    }
  }

  if (indexToHighlight !== activeLyricIndex && indexToHighlight !== -1) {
    if (activeLyricIndex !== -1 && currentLyricElements[activeLyricIndex]) {
      currentLyricElements[activeLyricIndex].el.classList.remove('active');
    }

    activeLyricIndex = indexToHighlight;
    const activeEl = currentLyricElements[activeLyricIndex].el;
    activeEl.classList.add('active');

    // Rolar suavemente para manter a frase em foco
    activeEl.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
}

// Abrir e Fechar Modal de Letra
function openLyrics() {
  lyricsModal.classList.add('open');
}

function closeLyrics() {
  lyricsModal.classList.remove('open');
}

btnLyrics.addEventListener('click', openLyrics);
btnCloseLyrics.addEventListener('click', closeLyrics);
lyricsBackdrop.addEventListener('click', closeLyrics);
btnMainPlay.addEventListener('click', togglePlayPause);

// Inicia aplicação
renderCategories();
renderGrid();
