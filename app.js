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
    id: "nanodesafio",
    name: "Nanodesafio",
    icon: "🌟"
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
  },
  {
    id: "oracoes",
    name: "Orações",
    icon: "🙏"
  },
  {
    id: "novociclo",
    name: "Novo Ciclo",
    icon: "🌱"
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
    subtitle: "Autorregulação, granularidade & escuta interna",
    src: "áudios/Eu acolho minhas emoções.m4a",
    duration: "04:30",
    defaultLoop: false,
    available: false,
    lyrics: [
      { time: 0, text: "Bom dia!" },
      { time: 2, text: "Vou começar com uma pergunta:" },
      { time: 4, text: "Como você está? De verdade." },
      { time: 8, text: "Não a resposta de sempre — aquele 'bem', correndo, 'tudo certo'..." },
      { time: 13, text: "A resposta que o seu corpo daria. Então, vamos ouvi-lo." },
      { time: 18, text: "Deixe o ar sair pela boca, devagar, como quem suspira." },
      { time: 26, text: "E leve a atenção para o peito e a barriga... Sem mudar nada, só escutando." },
      { time: 33, text: "Existe uma ideia que a neurociência vem mostrando:" },
      { time: 36, text: "As emoções que a gente não percebe continuam trabalhando, só que nos bastidores." },
      { time: 43, text: "Pense nelas como um mensageiro batendo à porta: se você não atende, ele não vai embora — ele bate mais forte." },
      { time: 51, text: "Aquela irritação sem motivo, o cansaço que o sono não resolve, o aperto antes de uma reunião..." },
      { time: 59, text: "...podem ser batidas na porta. E atender não significa abrir a casa e deixar tudo entrar: significa ouvir o que o mensageiro veio dizer." },
      { time: 70, text: "Hoje o exercício é este: dar um nome mais preciso ao que você sente." },
      { time: 76, text: "Os estudos sobre granularidade emocional sugerem que isso ajuda a regular as emoções." },
      { time: 84, text: "Não é a mesma coisa sentir 'estou mal' e sentir 'sinto frustração porque ninguém me ouviu'." },
      { time: 92, text: "Então tente: qual foi a palavra que veio primeiro para como você está? Mal? Cansaço? Estresse?" },
      { time: 101, text: "Agora procure uma palavra mais exata no lugar dessa:" },
      { time: 105, text: "Será que é decepção? Sobrecarga? Insegurança? Solidão? Culpa?" },
      { time: 112, text: "Ou até alívio, ou alegria, que você nem se deu conta?" },
      { time: 117, text: "Onde essa emoção mora no corpo? Aperta? Pesa? Queima? Vibra?" },
      { time: 125, text: "Agora uma pergunta importante:" },
      { time: 128, text: "A ciência fala em contágio emocional: a gente absorve o clima de quem está por perto, muitas vezes sem perceber." },
      { time: 136, text: "A pressa de alguém, a preocupação de um familiar, o peso de um ambiente..." },
      { time: 141, text: "Então pergunte por dentro: isso nasceu em mim, ou eu peguei de fora?" },
      { time: 149, text: "Se veio de fora, reconheça, respire e deixe sair junto com o ar." },
      { time: 155, text: "Se é sua, ela merece ser ouvida. Fique com ela por um instante, como quem escuta um amigo, sem corrigir e sem dar conselho." },
      { time: 164, text: "Agora deixe as perguntas trabalharem. Apenas solte e permita que a informação venha à tona:" },
      { time: 172, text: "O que essa emoção está protegendo em mim?" },
      { time: 177, text: "Em que momento da minha vida eu aprendi que sentir isso era fraqueza, exagero ou perigo?" },
      { time: 184, text: "Se essa emoção pudesse falar, que necessidade antiga ela estaria tentando me mostrar?" },
      { time: 191, text: "Que parte de mim está esperando há muito tempo para ser ouvida?" },
      { time: 196, text: "O que eu viveria hoje se me permitisse sentir sem me julgar?" },
      { time: 201, text: "Se eu tratasse o que sinto com a mesma gentileza que tenho com quem amo, o que diria a mim agora?" },
      { time: 208, text: "Agora repita comigo — em voz alta ou só por dentro:" },
      { time: 212, text: "Eu escuto o que eu sinto." },
      { time: 215, text: "Sentir não é fraqueza. É informação." },
      { time: 219, text: "Eu posso sentir e, ao mesmo tempo, escolher o que fazer." },
      { time: 224, text: "Leve esta prática para o dia: quando uma emoção bater à porta, pare por 10 segundos e procure a palavra mais exata para ela." },
      { time: 232, text: "E se pergunte: isso é meu ou veio de fora?" },
      { time: 235, text: "Não precisa ser perfeita — só mais precisa do que 'estou mal'." },
      { time: 240, text: "Cada vez que você faz isso, o cérebro aprende que sentir e continuar de pé podem acontecer juntos." },
      { time: 247, text: "Inspire fundo... e solte." },
      { time: 254, text: "Quando sentir que é hora, abra os olhos e leve a mão ao peito, em sinal de gentileza." },
      { time: 259, text: "Que o seu dia tenha espaço para tudo o que você sentir." },
      { time: 262, text: "Bom dia! ✨" }
    ]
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
    id: 15,
    title: "Tornando o Futuro Familiar",
    category: "despertar",
    categoryLabel: "Despertar Matinal",
    subtitle: "Tornando desejos reais na rotina de uma terça-feira comum",
    src: "áudios/Uma terça feira comum.m4a",
    duration: "06:12",
    defaultLoop: false,
    available: false,
    isPremium: true,
    buyUrl: "https://pay.hotmart.com/seu-link-aqui",
    subliminalNote: "🎧 Contém frequências e comandos subliminares de fundo. Ouça de preferência com fones de ouvido.",
    lyrics: [
      { time: 0, text: "Antes de começar, deixe o que for esperar, esperar. Se puder, feche os olhos." },
      { time: 5, text: "Inspire pelo nariz, bem devagar... e solte pela boca, soltando os ombros." },
      { time: 12, text: "De novo: inspire... e solte mais devagar do que a inspiração." },
      { time: 18, text: "Mais uma vez: inspire... e solte, relaxando o corpo." },
      { time: 25, text: "Hoje vamos fazer um exercício diferente." },
      { time: 28, text: "Em vez de imaginar como seria conquistar algo, vamos imaginar como é viver com aquilo que já é seu." },
      { time: 34, text: "Existe uma diferença enorme entre essas duas coisas." },
      { time: 38, text: "Quando você imagina a conquista, você imagina o grande momento: a chave na mão, a notícia, a comemoração..." },
      { time: 45, text: "Mas o cérebro entende o grande momento como algo especial, raro, distante. Algo que acontece com os outros." },
      { time: 52, text: "E aquilo que já faz parte da vida? Ninguém passa o dia comemorando. Você simplesmente vive." },
      { time: 58, text: "O cérebro funciona por familiaridade: o que é familiar parece seguro; o que é raro parece longe." },
      { time: 66, text: "E existe uma descoberta da neurociência que ajuda aqui:" },
      { time: 69, text: "As mesmas redes que usamos para lembrar o passado também são usadas para imaginar o futuro com detalhes." },
      { time: 76, text: "Quanto mais comum e mais detalhada a cena, mais ela parece uma lembrança — e menos parece um sonho distante." },
      { time: 83, text: "Então vamos construir essa cena. Primeiro, escolha um desejo:" },
      { time: 88, text: "Pode ser uma casa, um carro, uma conquista no trabalho, uma vida financeira diferente, uma relação, uma mudança de rotina..." },
      { time: 97, text: "Escolha um só. Aquele que veio primeiro." },
      { time: 103, text: "Agora solte um pouco mais o corpo: maxilar solto, ombros longe das orelhas, mãos descansando." },
      { time: 114, text: "Eu te convido a dar um salto no tempo. Não o dia da conquista — um dia comum, depois dela." },
      { time: 122, text: "Uma terça-feira qualquer, daquelas sem nada de especial, em que esse desejo já faz parte da sua vida." },
      { time: 130, text: "Onde você está agora nessa terça-feira comum? Como está o ambiente ao seu redor? Que luz, que cheiros, que sons?" },
      { time: 139, text: "Como o seu corpo se sente aí, já vivendo isso como normal? Como é a sua respiração nessa vida? Como estão seus ombros? Como está o seu rosto?" },
      { time: 150, text: "Agora vem a parte mais importante: quando algo já é real, ele traz também pequenos contratempos. Tudo o que é real traz." },
      { time: 159, text: "Se você tem uma casa reformada, existe o dia em que você precisa decidir onde colocar cada móvel." },
      { time: 164, text: "Se você tem um carro novo, existe o dia em que você roda 40 minutos atrás de uma vaga." },
      { time: 169, text: "Se você tem uma vida financeira diferente, existe o dia em que você precisa escolher entre duas boas opções — e isso dá trabalho." },
      { time: 177, text: "Então eu te pergunto: qual seria o contratempo que você estaria vivendo hoje se aquilo que tanto deseja já fosse realidade?" },
      { time: 187, text: "Pense em algo pequeno, banal, até chato. Qual seria o contratempo que hoje você até gostaria de ter?" },
      { time: 198, text: "Onde você está quando isso acontece? O que você sente no corpo? Impaciência? Cansaço? Um suspiro?" },
      { time: 207, text: "E o que você pensa? Algo como: 'Ah, logo hoje?'" },
      { time: 212, text: "Perceba uma coisa curiosa: você está reclamando de algo que só existe porque o seu desejo já aconteceu." },
      { time: 220, text: "Como é sentir isso? Esse é o efeito do exercício." },
      { time: 224, text: "Você deixou de olhar para a conquista como um prêmio distante e passou a vê-la como parte da sua vida." },
      { time: 230, text: "Agora aprofunde mais. Não precisa responder rápido — apenas solte e permita que a informação venha à tona:" },
      { time: 238, text: "Quem eu sou nessa vida que não sou agora?" },
      { time: 241, text: "Que decisão pequena eu tomo nessa vida, sem pensar muito, que hoje eu adio?" },
      { time: 247, text: "Que crença eu precisaria soltar para que isso pareça normal para mim?" },
      { time: 251, text: "Se esse desejo já fosse comum na minha vida, o que eu pararia de fazer? E o que eu começaria a fazer?" },
      { time: 258, text: "E se eu não precisasse mais provar nada, nem para mim, nem para ninguém, como seria o meu dia?" },
      { time: 264, text: "E se o trânsito que hoje parece um problema fosse apenas o caminho para buscar algo na sua casa nova?" },
      { time: 270, text: "Agora volte uma última vez para essa cena comum. Sinta a calma de quem não está tentando conquistar — de quem já está vivendo." },
      { time: 279, text: "Sem pressa. Sem ansiedade. Sem prova." },
      { time: 283, text: "Repare onde essa calma mora no seu corpo: no peito? Na barriga? Nas mãos?" },
      { time: 292, text: "Fique com essa sensação." },
      { time: 294, text: "Agora repita comigo — em voz alta ou só por dentro:" },
      { time: 298, text: "Eu vivo a partir da calma de quem já tem." },
      { time: 303, text: "Esse desejo cabe na minha rotina." },
      { time: 306, text: "Eu deixo o que eu quero se tornar comum na minha vida." },
      { time: 310, text: "Eu escolho um passo simples hoje na direção dessa vida." },
      { time: 315, text: "Antes de voltar, escolha um passo real, bem pequeno, que você pode dar na vida de verdade, na direção desse desejo." },
      { time: 323, text: "Imaginar abre o caminho, mas é a ação que anda por ele. Qual é esse passo? Guarde essa resposta." },
      { time: 331, text: "Inspire fundo mais uma vez... e solte, soltando também qualquer pressa." },
      { time: 341, text: "Se você estiver indo dormir, relaxe o corpo e deixe o sono chegar, levando com você essa sensação de calma." },
      { time: 349, text: "Se estiver começando o dia, mexa os dedos das mãos, dos pés... e volte devagar para este lugar." },
      { time: 356, text: "Leve essa terça-feira comum com você." },
      { time: 360, text: "Quando o desejo vira rotina, vai ser só mais um dia. Com gratidão, siga em frente. ✨" }
    ]
  },
  {
    id: 14,
    title: "Eu Me Acalmo Agora",
    category: "corpo",
    categoryLabel: "Corpo & Psicossomática",
    subtitle: "Alívio imediato da ansiedade, desativação do alarme & presença",
    src: "áudios/Eu Me Acalmo Agora (ansiedade).m4a",
    duration: "04:20",
    defaultLoop: false,
    available: true,
    subliminalNote: "🎧 Contém frequências integrativas e comandos subliminares de fundo. Ouça de preferência com fones de ouvido.",
    lyrics: [
      { time: 0, text: "Eu estou aqui com você." },
      { time: 3, text: "O que você está sentindo é real e é desconfortável." },
      { time: 9, text: "Mas você não está em perigo agora." },
      { time: 12, text: "O seu corpo disparou um alarme. Só isso." },
      { time: 17, text: "Esse alarme tem começo, meio e fim. E vamos ajudar o corpo a desligá-lo." },
      { time: 24, text: "Você não precisa fazer nada além de me acompanhar." },
      { time: 29, text: "Se puder, apoie os pés no chão. Sinta o peso do corpo sendo sustentado: a cadeira, a cama, o chão... Você está apoiado(a)." },
      { time: 45, text: "Vamos respirar juntos:" },
      { time: 49, text: "Inspire pelo nariz contando até quatro: 1... 2... 3... 4." },
      { time: 58, text: "Agora solte pela boca, bem devagar, contando até seis: 1... 2... 3... 4... 5... 6." },
      { time: 112, text: "Quando a expiração é mais longa que a inspiração, o corpo recebe o sinal de que pode baixar o alarme." },
      { time: 121, text: "De novo: inspire... 2... 3... 4... E solte... 2... 3... 4... 5... 6." },
      { time: 136, text: "Mais uma vez: inspire... 2... 3... 4... E solte... 2... 3... 4... 5... 6." },
      { time: 151, text: "Muito bem. Continue no seu ritmo." },
      { time: 156, text: "Agora, vamos trazer a atenção para o que está ao redor. Pode abrir os olhos." },
      { time: 203, text: "Olhe devagar e encontre 5 coisas que você vê. Escolha uma por uma, sem pressa." },
      { time: 213, text: "Agora encontre 4 coisas que você pode tocar: a textura da roupa, a superfície sob as mãos..." },
      { time: 223, text: "3 sons que você consegue ouvir: perto ou longe." },
      { time: 230, text: "2 coisas que você consegue cheirar, ou imagine o seu cheiro favorito." },
      { time: 238, text: "E 1 coisa que você sente no gosto, ou apenas engula devagar." },
      { time: 245, text: "Você acabou de trazer a atenção do alarme para o presente. É assim que a mente volta para o chão." },
      { time: 252, text: "Solte o maxilar. Solte os ombros. Deixe as mãos abertas." },
      { time: 300, text: "Inspire... 2... 3... 4... E solte devagar... 2... 3... 4... 5... 6." },
      { time: 316, text: "Agora, repita comigo — em voz alta ou só por dentro:" },
      { time: 321, text: "Eu estou seguro(a) agora." },
      { time: 325, text: "Essa ansiedade vai diminuir." },
      { time: 329, text: "O meu corpo sabe se acalmar." },
      { time: 333, text: "Eu já passei por isso antes. E eu estou aqui." },
      { time: 336, text: "Eu respiro. E eu volto para o presente." },
      { time: 340, text: "Perceba como o corpo está agora: talvez um pouco mais leve, talvez ainda com alguma agitação. Os dois estão certos." },
      { time: 352, text: "Se precisar, volte a este áudio quantas vezes quiser." },
      { time: 356, text: "Inspire fundo mais uma vez... e solte devagar." },
      { time: 406, text: "Quando sentir que é hora, volte com calma." },
      { time: 410, text: "Você não está sozinho(a). ✨" }
    ]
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
  },
  {
    id: 16,
    title: "Eu Ouso Receber",
    category: "nanodesafio",
    categoryLabel: "Nanodesafio",
    subtitle: "Ouça 3 vezes em um dia para expandir seu receber",
    src: "áudios/eu ouso receber.m4a",
    duration: "04:18",
    defaultLoop: false,
    available: true,
    subliminalNote: "🎧 Nanodesafio (3x ao dia) • Contém comandos subliminares de fundo. Ouça de preferência com fones de ouvido.",
    lyrics: [
      { time: 0, text: "Olá!" },
      { time: 1, text: "Onde que é que você esteja agora?" },
      { time: 3, text: "Este momento é seu." },
      { time: 5, text: "Este é o seu \"nano desafio ouse receber\"." },
      { time: 9, text: "Você vai ouvir frases e perguntas curtas." },
      { time: 12, text: "Não precisa responder nada." },
      { time: 13, text: "Só escute e se puder recite junto comigo, cominado." },
      { time: 17, text: "Deixas palavras entrarem enquanto você faz o que estiver fazendo." },
      { time: 21, text: "Quando o áudio terminar, ou seja novo." },
      { time: 23, text: "Até completar três vezes." },
      { time: 25, text: "Vamos começar?" },
      { time: 26, text: "Deixe que o seu corpo escute, o que somente já está pronta pra aceitar." },
      { time: 31, text: "Eu ouzo o receber." },
      { time: 33, text: "E tudo que desejo chega a mim com leveza, prazer e plenitude." },
      { time: 39, text: "Agora pense no seu desejo." },
      { time: 44, text: "Ele está a caminho." },
      { time: 45, text: "E eu abro as mãos e o coração pra acolher." },
      { time: 49, text: "Eu mereço receber." },
      { time: 51, text: "E hoje eu me permito acolher mais do que o suficiente." },
      { time: 55, text: "Agora vamos começar a perguntar." },
      { time: 57, text: "Não procure respostas." },
      { time: 59, text: "Uma pergunta bem feita já abre espaço sozinho." },
      { time: 63, text: "Quantos encantos e maravilhas eu me permito oferecer e acolher hoje." },
      { time: 68, text: "Que presença, abertura, clareza e decisões eu preciso assumir hoje pra usar receber muito" },
      { time: 75, text: "mais do que o básico." },
      { time: 78, text: "Que portas já estão abertas pra mim e eu ainda não atravesei por me achar pequeno demais" },
      { time: 83, text: "pra elas." },
      { time: 85, text: "Quantos do que eu desejo já estava tendo a minha porta, esperando que eu diga assim." },
      { time: 90, text: "Muitas vezes o que a gente desejo já começou a chegar, só não foi notado." },
      { time: 95, text: "Vamos olhar pra isso com carinho." },
      { time: 97, text: "Que presentes a vida já me entrega todos os dias, que eu ainda não percebi como presentes." },
      { time: 103, text: "Como isso, que já é bom, pode se tornar ainda mais bonito do que eu imagino." },
      { time: 110, text: "O que eu sei sobre o meu próprio valor, que eu ainda não me permitir reconhecer e aceitar?" },
      { time: 116, text: "De que forma eu posso me agradecer hoje por tudo que já conquistei e acolhi?" },
      { time: 121, text: "Agora um pouco mais de coragem." },
      { time: 125, text: "Imagine que ninguém está olhando e que você não precisa provar nada a ninguém." },
      { time: 131, text: "O que eu ainda não tive coragem de ser que se eu tivesse, traria mais leveza, prazer" },
      { time: 136, text: "e plenitude pra todas as áreas da minha vida." },
      { time: 142, text: "Se eu não precisasse merecer nem provar nada, o que eu escolheria receber agora?" },
      { time: 150, text: "O que eu preciso soltar hoje, pra que minhas mãos fiquem livres pra receber?" },
      { time: 157, text: "Quase lá?" },
      { time: 158, text: "Vamos terminar trazendo leveza pra o caminho." },
      { time: 162, text: "Como eu posso tornar o caminho até aquilo que escolhe o mais leve, mais divertido e" },
      { time: 168, text: "mais prazeroso?" },
      { time: 171, text: "Que pequena decisão eu posso tomar agora que abriria espaço pra receber algo muito maior?" },
      { time: 178, text: "Quem eu posso me tornar hoje, ao usar receber, que faria da minha vida a uma grande celebração?" },
      { time: 188, text: "Agora vamos fechar com uma liberação." },
      { time: 191, text: "Acompanhe em pensamento no seu tempo." },
      { time: 195, text: "Tudo que me impede, trava ou adia o meu receber e que eu carrego como você fosse" },
      { time: 200, text: "meu, eu solto agora." },
      { time: 204, text: "Todas as crenças, decisões, promessas e medos que criaram esse limite, eu libero." },
      { time: 213, text: "Eu desfaço, eu dissolvo." },
      { time: 217, text: "Tudo osus não posso, não mereço, e ainda não é hora de qualquer tempo e de qualquer" },
      { time: 224, text: "lugar." },
      { time: 225, text: "Eu devolvo e deixo-ia, mil vezes, de todas as fornas, em todas as direções, e assim-á." },
      { time: 236, text: "Uuh, você ouzou, sinta o espaço que se abriu." },
      { time: 244, text: "Se este foi o seu primeiro ou segundo ciclo, ou se anovamente quando quiser, até completar" },
      { time: 250, text: "três vezes." },
      { time: 252, text: "Quando completar o terceiro, agradeço e deixe chegar." }
    ]
  },
  {
    id: 24,
    title: "Oração para noite de Natal",
    category: "oracoes",
    categoryLabel: "Orações",
    subtitle: "Oração especial para a noite de Natal",
    src: "áudios/Oração Noite de Natal.m4a",
    duration: "02:25",
    defaultLoop: false,
    available: true,
    lyrics: [
      { time: 0, text: "Nesta noite de Natal, vamos fazer uma pausa. Respirar fundo... e agradecer." },
      { time: 12, text: "Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que fazes brotar o pão da terra..." },
      { time: 20, text: "e que nesta noite nos deste o maior presente de todos: o nascimento de Jesus." },
      { time: 26, text: "Se tivéssemos recebido apenas a alegria de celebrar a Tua chegada em Belém, já teria nos bastado." },
      { time: 33, text: "Mas Tu nos cercas de vida, de saúde e de pessoas que amamos." },
      { time: 40, text: "Abençoa as famílias que estão reunidas e as que estão distantes." },
      { time: 46, text: "Conforta quem sente saudade, quem perdeu alguém querido, quem enfrenta a solidão nesta noite." },
      { time: 53, text: "Que nenhuma mesa fique sem pão, e que ninguém se sinta esquecido." },
      { time: 58, text: "Que o Senhor abençoe este alimento e guarde este lar." },
      { time: 63, text: "Que o Senhor faça resplandecer o Seu rosto sobre cada pessoa que nos ouve agora, tenha misericórdia de nós... e nos dê a Sua paz." },
      { time: 71, text: "Ensina-nos a perdoar, a recomeçar e a repartir, não só hoje, mas durante todo o ano que virá." },
      { time: 80, text: "Agora, juntos, vamos rezar a oração que Jesus nos ensinou:" },
      { time: 84, text: "Orem assim: Pai nosso, que estais no céu, santificado seja o vosso nome," },
      { time: 91, text: "venha a nós o vosso reino, seja feita a vossa vontade, assim na terra como no céu." },
      { time: 99, text: "O pão nosso de cada dia nos dai hoje, perdoai as nossas dívidas," },
      { time: 105, text: "assim como nós perdoamos aos nossos devedores, e não nos deixeis cair em tentação, mas livrai-nos do mal." }
    ]
  },
  {
    id: 25,
    title: "1. Eu Encerro o Que Passou",
    category: "novociclo",
    categoryLabel: "Novo Ciclo",
    subtitle: "Fechamento de ciclo e liberação do passado",
    src: "áudios/1. Eu Encerro o Que Passou (1).m4a",
    duration: "05:30",
    defaultLoop: false,
    available: false,
    releaseDate: "2026-12-23T00:00:00-03:00",
    releaseDateLabel: "23 de Dezembro",
    lyrics: [
      { time: 0, text: "Hoje é dia de encerrar o que passou." },
      { time: 4, text: "Imagine uma mochila nas suas costas, pesada, carregada com tudo que você viveu neste último" },
      { time: 11, text: "ciclo." },
      { time: 13, text: "Conversas que ficaram mal resolvidas, decisões que você ainda revisita." },
      { time: 19, text: "Expectativas que não se cumpriram, cansaços que você nunca teve tempo de sentir, sinta" },
      { time: 27, text: "o peso dela agora, nos ombros e no pescoço." },
      { time: 33, text: "Inspire pelo mariz e solte pela boca, devagar como quem tira a mochila das costas." },
      { time: 44, text: "Hoje o tema é encerrar, parece simples, mas quase ninguém faz." },
      { time: 50, text: "A gente começa coisas novas sem fechar as antigas e leva a mochila inteira pro próximo ciclo." },
      { time: 58, text: "Existe uma pesquisa interessante sobre isso, chamada \"efeito do recomeço\"." },
      { time: 63, text: "Ela mostra que marcos de tempo, como um novo mês, um aniversário ou uma virada de fase," },
      { time: 70, text: "ajudam as pessoas a se sentirem mais abertas a mudar." },
      { time: 74, text: "O cérebro separa a vida em capítulos, e um capítulo novo parece mais possível do que continuar" },
      { time: 81, text: "de onde parou." },
      { time: 83, text: "Mas existe um detalhe, o capítulo novo só começa de verdade quando o anterior é fechado" },
      { time: 89, text: "com consciência." },
      { time: 90, text: "Então vamos fazer isso agora, com calma." },
      { time: 95, text: "Leve a atenção para o corpo, perceba onde você carrega esse ciclo que passou, no peito," },
      { time: 102, text: "nos hombros, num estômago." },
      { time: 105, text: "Respire até esse lugar, inspire e solte, mais longo do que a inspiração." },
      { time: 116, text: "Agora, olhe para esse ciclo como quem folhei um livro." },
      { time: 122, text: "Quais foram os capítulos mais difíceis, e os mais bonitos, onde você riu, aprendeu," },
      { time: 130, text: "se surpreendeu?" },
      { time: 133, text: "Agora deixe as perguntas trabalharem." },
      { time: 135, text: "Não precisa responder, apenas solte, e permita que a informação venha a tona." },
      { time: 143, text: "O que eu aceito deixar para trás?" },
      { time: 147, text: "O que eu continuei fazendo neste ciclo só para não decepcionar alguém?" },
      { time: 153, text: "O que eu chamo de paciência, mas que talvez seja medo de soltar?" },
      { time: 159, text: "Que versão de mim eu preciso encerrar para que a próxima possa existir?" },
      { time: 166, text: "O que ficaria leve na minha vida se eu parar-se de carregar isso?" },
      { time: 171, text: "O que esse ciclo me ensinou que eu não teria aprendido de outra forma?" },
      { time: 176, text: "Que parte de mim cresceu aqui e merece ser reconhecida?" },
      { time: 181, text: "Se eu pudesse agradecer a este ciclo por uma única coisa, qual seria?" },
      { time: 188, text: "Agora faça um pequeno ritual por dentro." },
      { time: 192, text: "Imagine que você abre a mochila e tira de lá uma coisa de cada vez." },
      { time: 198, text: "O que ficou mal resolvido, você olha, reconhece e deixa sobre a mesa." },
      { time: 206, text: "O que você achava que precisava provar, você olha, reconhece e deixa sobre a mesa?" },
      { time: 213, text: "O que não era seu para carregar?" },
      { time: 216, text: "Você olha, reconhece e deixa sobre a mesa." },
      { time: 220, text: "E no fundo da mochila ficam as coisas que valem a pena, o que você aprendeu, quem esteve" },
      { time: 228, text: "ao seu lado, a força que você descobriu ter, isso você leva." },
      { time: 235, text: "Sinta o corpo agora, mais leve, onde essa leve aparece?" },
      { time: 241, text: "Os ombros, no peito, na respiração? Fique com essa sensação." },
      { time: 248, text: "Agora repita comigo, em voz alta ou só por dentro." },
      { time: 253, text: "Eu reconheço que vivia, eu agradeço que me ensinou, eu solto o que já cumpriu o seu papel." },
      { time: 260, text: "Este capítulo termina e eu sigo com o melhor dele." },
      { time: 264, text: "Por o dia de hoje, uma prática simples." },
      { time: 267, text: "Escolha uma coisa que você vai encerrar de forma concreta." },
      { time: 270, text: "Pode ser algo que ninguém mais vê, só você sabia o que é." },
      { time: 274, text: "Para inspirar, deixar de seguir um perfil que te faz se comparar, silenciar um grupo" },
      { time: 280, text: "de mensagens que te consome, apagar uma conversantiga que você relei e te machuca, cancelar" },
      { time: 286, text: "uma senatura que você não usa mais, recusar um compromisso que você aceitou por obrigação," },
      { time: 292, text: "ou ter aquela conversa que você vem adiando, mas o que veio primeiro a sua mente pode" },
      { time: 297, text: "ser outra coisa, confine ela." },
      { time: 301, text: "Só uma." },
      { time: 302, text: "Escolha agora." },
      { time: 304, text: "Encerrar não é esquecer, é decidir que aquilo não conduz mais a sua vida." },
      { time: 310, text: "Inspere fundo e solte de vagar." },
      { time: 316, text: "Mexa os dedos das mãos, dos pés e abro os olhos quando senti que é hora." },
      { time: 323, text: "Um capítulo se fecha, o próximo ainda está em branco." }
    ]
  },
  {
    id: 26,
    title: "2. Eu Reconheço Meu Caminho",
    category: "novociclo",
    categoryLabel: "Novo Ciclo",
    subtitle: "Clareza e reconhecimento da própria jornada",
    src: "áudios/2. Eu Reconheço Meu Caminho.m4a",
    duration: "04:56",
    defaultLoop: false,
    available: false,
    releaseDate: "2026-12-30T00:00:00-03:00",
    releaseDateLabel: "30 de Dezembro",
    lyrics: [
      { time: 0, text: "Hoje a dia de reconhecer o caminho que você já fez." },
      { time: 5, text: "Imagine que você acabou de chegar a um mirante, depois de uma subida longa." },
      { time: 10, text: "Seu corpo está cansado, mas é um cansaço bom, de quem andou." },
      { time: 15, text: "Pária aqui, e pela primeira vez, em vez de olhar para o topo que ainda falta, vire-se" },
      { time: 22, text: "e olhe para trás." },
      { time: 24, text: "Inspire pelo nariz, e solte pela boca, devagar." },
      { time: 30, text: "Como quem recupera o fôlego depois da subida." },
      { time: 33, text: "De novo, inspire, e solte, deixando os ombros de serem." },
      { time: 41, text: "Existe uma característica do cérebro que explica porque tanta gente nunca se sente chegando lá." },
      { time: 47, text: "Ela se chama viés de negatividade." },
      { time: 50, text: "O cérebro dá mais peso ao que deu errado, ao que falta, e ao que ainda não foi feito," },
      { time: 56, text: "do que ao que deu certo." },
      { time: 58, text: "Isso protegeu os nossos antepassados, mas hoje faz com que a gente esqueçam quanto já andou," },
      { time: 65, text: "e só enxergue a distância até o próximo topo." },
      { time: 68, text: "E há uma pesquisa sobre o princípio do progresso." },
      { time: 72, text: "Perceber o próprio avanço, o mesmo pequeno, é um dos fatores que mais sustentam a motivação." },
      { time: 79, text: "Então, reconhecer o caminho não é vaidade, é combustível." },
      { time: 84, text: "Agora, olha para trás de vagar, onde você estava há um ano, o que naquele tempo parecia impossível" },
      { time: 94, text: "e hoje é rotina, que dificuldade você atravessou e talvez nunca tenha reconhecido como uma vitória." },
      { time: 102, text: "Percebam o corpo enquanto você olha, algo se aquece, algo se soltando o peito?" },
      { time: 110, text: "Agora deixe as perguntas trabalhar, não precisa responder, apenas solte e permita que a informação" },
      { time: 117, text: "venha à tona." },
      { time: 120, text: "Que versão de mim lá atrás ficaria surpresa com o que eu já consegui." },
      { time: 126, text: "Quais foram as decisões, pequenas ou grandes, que me trouxeram até aqui?" },
      { time: 132, text: "Que força eu usei em momentos difíceis e passei a chamar de obrigação em vez de coragem?" },
      { time: 139, text: "O que eu aprendi sozinho ou sozinho ou com a ajuda de alguém que hoje me sustenta?" },
      { time: 145, text: "O que eu diria a quem eu fui no começo dessa subida?" },
      { time: 149, text: "Se eu me tratasse como alguém que merece reconhecimento, o que eu me diria agora?" },
      { time: 155, text: "E se o caminho que eu já fiz fosse a prova de que eu consigo continuar?" },
      { time: 159, text: "Agora, por dentro, façam o gesto simples, leve a mão ao peito e agradeça a você pelo caminho." },
      { time: 168, text: "Por ter continuado nos dias em que quis parar, por ter voltado depois de cair, por ter" },
      { time: 174, text: "chegado até aqui, sim tão corpo agora, onde esse reconhecimento parece?" },
      { time: 180, text: "O peito, na garganta, os olhos, fique com essa sensação." },
      { time: 187, text: "Agora repita comigo em voz alta ou só por dentro." },
      { time: 191, text: "Eu reconheço o caminho que eu já fiz, eu honro cada passo, os fáceis e os difíceis" },
      { time: 198, text: "eu sou a prova de que eu continuo, eu olho para trás com respeito e para frente com" },
      { time: 205, text: "confiança." },
      { time: 206, text: "Para o dia de hoje, uma prática simples, escolha três coisas que você já conquistou e" },
      { time: 213, text: "que você nunca tinha parado para reconhecer, podem ser grandes, podem ser pequenas, podem" },
      { time: 219, text: "ser coisas que só você sabe, escrevem algum lugar ou diga em voz alta." },
      { time: 227, text: "Esse vi é outra coisa, diferente de tudo que disse, confia em ela." },
      { time: 234, text: "Recunhecer não é parar de querer mais, é lembrar de onde você partiu." },
      { time: 241, text: "Antes de descer do mirante, olhe mais uma vez para o caminho, cada curva dele foi feita" },
      { time: 247, text: "por você, cada passo, até nos dias em que você não acreditou, isso não aconteceu" },
      { time: 255, text: "por acaso, foi você, continuando, dia após dia." },
      { time: 263, text: "Leve-se reconhecimento no peito, como quem guarda algo precioso no poço, um espirifundo" },
      { time: 272, text: "e solte de vagar." },
      { time: 276, text: "Mexa os dedos das mãos, dos pés e abra os olhos quando sentirem que é hora, o topo" },
      { time: 283, text: "ainda tá lá, esperando." },
      { time: 286, text: "Mas agora você sobe sabendo de onde vem e do que é capaz." }
    ]
  },
  {
    id: 27,
    title: "3. Eu Limpo Meu Espaço",
    category: "novociclo",
    categoryLabel: "Novo Ciclo",
    subtitle: "Renovação energética e abertura para o novo",
    src: "áudios/3. Eu Limpo Meu Espaço.m4a",
    duration: "05:53",
    defaultLoop: false,
    available: false,
    releaseDate: "2027-01-06T00:00:00-03:00",
    releaseDateLabel: "06 de Janeiro",
    lyrics: [
      { time: 0, text: "Hoje é dia de limpar o seu espaço." },
      { time: 4, text: "Imagine uma casa que ficou fechada por muito tempo." },
      { time: 9, text: "O ar parado, a luz fraca, poeira sobre os móveis, coisas empilhadas pelos cantos, e você está na porta." },
      { time: 18, text: "Prestes a entrar." },
      { time: 21, text: "Inspire pelo nariz e solte pela boca de vagar." },
      { time: 28, text: "Como quem respira o ar de um lugar novo." },
      { time: 32, text: "De novo, inspire e solte, deixam do corpo ocupar o espaço." },
      { time: 41, text: "Existe uma pesquisa interessante sobre o que a desordem faz com o cérebro." },
      { time: 45, text: "E estudos de neurociência sugerem que tudo que está à vista, mesmo sem que a gente perceba, disputa a nossa atenção." },
      { time: 53, text: "O cérebro gasta a energia processando aquilo e sobra menos para o que importa." },
      { time: 58, text: "Isso vale para mente também, tarefas pela metade, conversas não respondidas, decisões adiadas." },
      { time: 65, text: "A psicologia chama isso de \"pendenças abertas\", e elas tendem a voltar aos pensamentos nos piores momentos." },
      { time: 72, text: "Um dado curioso, em alguns estudos, só fazer um plano simples para a pendência já reduziu esses pensamentos intrusivos, mesmo sem resolvê-la." },
      { time: 81, text: "Então, limpar não é só organizar, é devolver a atenção para você." },
      { time: 86, text: "Agora, volte para aquela casa fechada, você continua na porta com a mão na maçaneta." },
      { time: 93, text: "Sinta o chão sobre o espécio, sinta o ar parado vindo lá dentro, inspire e ao soltar o ar empurre a porta entre." },
      { time: 107, text: "Caminha de vagar pelos cómodos, não precisa arrumar nada ainda, só olhar." },
      { time: 113, text: "E então, abra a primeira janela, deixe a luz entrar." },
      { time: 118, text: "Essa é a janela da mente, o que está ocupando espaço aí dentro." },
      { time: 124, text: "Preocupações que se repetem, listas que nunca terminam, pensamentos que giram em círculo, respire até esse lugar." },
      { time: 136, text: "Inspire e solte, mais longo do que a inspiração." },
      { time: 145, text: "Abra a segunda janela, essa é a janela do ambiente, a sua casa, a sua mesa, o seu quarto, o que está acumulado ali, esperando uma decisão." },
      { time: 160, text: "Abra a terceira janela, essa é a janela da rotina e do digital." },
      { time: 166, text: "O celular cheio, as notificações, os grupos, os compromissos que ocupam a agenda sem ocupar a curação." },
      { time: 175, text: "Perceba o corpo enquanto as janelas se mabrem, o peito se expande, os ombros descem, a respiração fica mais ampla." },
      { time: 184, text: "Agora deixe as perguntas trabalharem, não precisa responder, apenas solte e permita que a informação venha a tona." },
      { time: 193, text: "O que, na minha vida, ocupa espaço sem me devolver nada." },
      { time: 199, text: "O que eu guardo por culpa e não porque ainda me serve." },
      { time: 203, text: "Que decisão eu venho adiando e que está pesando mais do que a própria decisão pesaria." },
      { time: 210, text: "O que eu aceitei na minha rotina, só pra não dizer não." },
      { time: 214, text: "Se a minha mente fosse um cómodo, o que eu tiraria dele hoje? Que espaço vazio, eu tenho medo de deixar existir." },
      { time: 224, text: "O que poderia entrar na minha vida, se eu abri-se lugar?" },
      { time: 228, text: "Agora faça uma pequena limpeza por dentro." },
      { time: 232, text: "Imagine uma brisa atravessando a casa de uma janela até a outra." },
      { time: 237, text: "Ela leva a poeira, ela leva o ar parado." },
      { time: 241, text: "Você não precisa jogar nada fora agora, só abrir espaço." },
      { time: 246, text: "E onde havia peso, passa a existir, ar." },
      { time: 251, text: "Sinta um corpo agora, onde esse espaço nova parece?" },
      { time: 255, text: "No peito, na cabeça?" },
      { time: 257, text: "Na barriga?" },
      { time: 262, text: "Fique com essa sensação." },
      { time: 264, text: "Agora repita comigo em voz alta ou só por dentro." },
      { time: 270, text: "Eu abro espaço na minha mente." },
      { time: 274, text: "Eu abro espaço na minha casa e na minha rotina." },
      { time: 279, text: "Eu mantenho o que me serve e libero o que não serve mais." },
      { time: 283, text: "No meu espaço existir, ar, existir luz e existe lugar para um novo." },
      { time: 291, text: "Para o dia de hoje, uma prática simples." },
      { time: 294, text: "Escolha um pequeno espaço pra limpar." },
      { time: 297, text: "Por 10 minutos, pode ser uma gaveta, a bolsa, a mesa de trabalho, pode ser a galeria de" },
      { time: 303, text: "fotos do celular, os e-mails acumulados ou uma lista de contatos que não fazem mais sentido." },
      { time: 311, text: "Pode ser uma pendência que você vai finalmente transformar em um plano de três passos." },
      { time: 315, text: "Eu pode ser outra coisa, que só você sabe qual é." },
      { time: 319, text: "Confino que veio primeiro, só um espaço." },
      { time: 323, text: "Escolha agora, cada espaço limpo é uma mensagem para o cérebro, aqui, a lugar para o que" },
      { time: 330, text: "importa." },
      { time: 332, text: "Inspirir fundo e salte de vagar." },
      { time: 338, text: "Mexa os dedos das mãos, dos pés e abro os olhos quando senti que é hora." },
      { time: 345, text: "As janelas estão abertas." },
      { time: 347, text: "Agora é só deixar entrar o que é novo." }
    ]
  }
];

// Elementos do DOM
const audioElement = document.getElementById('audioElement');
const categoriesNav = document.getElementById('categoriesNav');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const audiosGrid = document.getElementById('audiosGrid');
const bottomPlayer = document.getElementById('bottomPlayer');
const playerThumb = document.getElementById('playerThumb');
const playerTitle = document.getElementById('playerTitle');
const playerSubtitle = document.getElementById('playerSubtitle');
const btnMainPlay = document.getElementById('btnMainPlay');
const mainPlayIcon = document.getElementById('mainPlayIcon');
const btnLyricsPlay = document.getElementById('btnLyricsPlay');
const lyricsPlayIcon = document.getElementById('lyricsPlayIcon');
const btnMobileMenu = document.getElementById('btnMobileMenu');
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
let searchQuery = "";
let currentTrackIndex = -1;
let isPlaying = false;
let isLoop = false;
let currentLyricElements = [];
let activeLyricIndex = -1;

// Palavras-chave de sentimentos/sintomas para busca inteligente
const FEELING_TAGS = {
  1: "manhã despertar presença energia foco começar o dia clareza",
  2: "insegurança medo duvidar de mim confiança força recomeçar",
  3: "merecimento dinheiro prosperidade culpa elogio ajuda aceitar",
  4: "dinheiro abundância escassez prosperidade riqueza escolhas",
  5: "controle ansiedade rigidez soltar fluir perfeccionismo",
  6: "autoestima valor amor próprio rejeição comparação",
  7: "coragem medo travado ação procastinação iniciativa",
  8: "tristeza raiva frustração cansaço irritação emoções chorar",
  9: "hábitos rotina procrastinação mudança neuroplasticidade",
  10: "noite dormir insônia cansaço descanso sono desacelerar",
  11: "dor de cabeça enxaqueca estresse tensão pressão",
  12: "dor no corpo músculo tensão cansaço físico relaxar",
  13: "pescoço ombros coluna travado peso estresse",
  14: "ansiedade pânico coração acelerado medo falta de ar calma sos",
  15: "futuro sonho desejo realização rotina calma ansiedade",
  16: "receber abundância dinheiro merecimento medo desafio",
  20: "culpa família pais lealdade escassez medo vergonha padrão",
  21: "dinheiro fácil sofrimento crença trabalho duro escassez",
  22: "alegria medo de ser feliz culpa sucesso celebração",
  23: "família lealdade prosperar culpa contrato inconsciente"
};

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Eventos da Barra de Busca
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    if (searchClearBtn) {
      searchClearBtn.style.display = searchQuery ? 'flex' : 'none';
    }
    renderGrid();
  });
}

if (searchClearBtn) {
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClearBtn.style.display = 'none';
    renderGrid();
    searchInput.focus();
  });
}

// Renderizar Menu de Categorias
function renderCategories() {
  categoriesNav.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `category-pill ${cat.id === selectedCategory ? 'active' : ''}`;
    btn.innerHTML = `<span class="cat-icon">${cat.icon}</span> ${cat.name}`;
    btn.addEventListener('click', () => {
      selectedCategory = cat.id;
      if (categoriesNav) categoriesNav.classList.remove('open');
      if (btnMobileMenu) btnMobileMenu.setAttribute('aria-expanded', 'false');
      renderCategories();
      renderGrid();
    });
    categoriesNav.appendChild(btn);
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

// Renderizar Seções e Faixas (Estilo Spotify)
function renderGrid() {
  audiosGrid.innerHTML = '';

  const q = normalizeText(searchQuery);

  const filtered = AUDIOS_DATA.filter(item => {
    const matchesCategory = selectedCategory === "todos" || item.category === selectedCategory;
    if (!matchesCategory) return false;

    if (!q) return true;
    const lyricsText = Array.isArray(item.lyrics) ? item.lyrics.map(l => l.text).join(" ") : "";
    const searchable = normalizeText(
      `${item.title} ${item.subtitle} ${item.categoryLabel} ${FEELING_TAGS[item.id] || ""} ${lyricsText}`
    );
    return searchable.includes(q);
  });

  if (filtered.length === 0) {
    audiosGrid.innerHTML = `
      <div class="empty-search-state">
        <h3>Nenhum áudio encontrado 🌸</h3>
        <p>Tente buscar por outro sentimento ou palavra (ex: <em>ansiedade, calma, dinheiro, dor, sono</em>).</p>
      </div>
    `;
    return;
  }

  const isLocalPreview = window.location.protocol === 'file:' ||
                         window.location.hostname === 'localhost' ||
                         window.location.hostname === '127.0.0.1';

  const sectionsToRender = CATEGORIES.filter(cat =>
    cat.id !== "todos" && (selectedCategory === "todos" || selectedCategory === cat.id)
  );

  sectionsToRender.forEach(cat => {
    const itemsInCat = filtered.filter(item => item.category === cat.id);
    if (itemsInCat.length === 0) return;

    const sectionEl = document.createElement('section');
    sectionEl.className = 'theme-section';

    const countLabel = itemsInCat.length === 1 ? '1 áudio' : `${itemsInCat.length} áudios`;
    sectionEl.innerHTML = `
      <div class="theme-section-header">
        <h2 class="theme-section-title"><span>${cat.icon}</span> ${cat.name}</h2>
        <span class="theme-section-count">${countLabel}</span>
      </div>
      <div class="track-list"></div>
    `;

    const trackListEl = sectionEl.querySelector('.track-list');

    itemsInCat.forEach((item) => {
      const realIndex = AUDIOS_DATA.findIndex(a => a.id === item.id);
      const row = document.createElement('div');
      const unlocked = isAudioUnlocked(item);
      const isCurrentActive = currentTrackIndex === realIndex && isPlaying;

      row.className = `track-row ${unlocked ? '' : 'is-coming-soon'} ${isCurrentActive ? 'active' : ''}`;
      row.id = `card-${realIndex}`;

      let badgeHtml = '';
      if (item.isPremium) {
        badgeHtml = isLocalPreview && item.src
          ? `<span class="track-row-badge badge-ready">👑 Teste</span>`
          : `<span class="track-row-badge badge-premium">👑 Exclusivo</span>`;
      } else if (!unlocked) {
        badgeHtml = item.releaseDateLabel
          ? `<span class="track-row-badge badge-soon">📅 ${item.releaseDateLabel}</span>`
          : `<span class="track-row-badge badge-soon">✨ Em breve</span>`;
      } else if (item.defaultLoop) {
        badgeHtml = `<span class="track-row-badge badge-loop">🔁</span>`;
      } else {
        badgeHtml = `<span class="track-row-badge badge-ready">Ativo</span>`;
      }

      const showLock = item.isPremium && !(isLocalPreview && item.src);
      const playBtnIcon = showLock
        ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg>`
        : (isCurrentActive
            ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
            : '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>');

      const durationText = showLock ? '👑' : (unlocked ? item.duration : '--:--');
      const canShare = unlocked && !item.isPremium && item.src;
      const shareBtnHtml = canShare
        ? `<button class="track-share-btn" data-share-id="${item.id}" title="Compartilhar link deste áudio" aria-label="Compartilhar ${item.title}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
          </button>`
        : '';

      row.innerHTML = `
        <button class="track-play-btn ${showLock ? 'card-lock-btn' : ''}" aria-label="${showLock ? 'Desbloquear' : 'Tocar'} ${item.title}">
          ${playBtnIcon}
        </button>
        <div class="track-row-info">
          <div class="track-row-title">${item.title}</div>
          <div class="track-row-subtitle">${item.subtitle}</div>
        </div>
        <div class="track-row-right">
          ${shareBtnHtml}
          ${badgeHtml}
          <span class="track-row-duration">${durationText}</span>
        </div>
      `;

      const shareBtn = row.querySelector('.track-share-btn');
      if (shareBtn) {
        shareBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          shareAudioLink(item);
        });
      }

      row.addEventListener('click', () => {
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

      trackListEl.appendChild(row);
    });

    audiosGrid.appendChild(sectionEl);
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
    const pauseSvg = `
      <rect x="6" y="4" width="4" height="16"></rect>
      <rect x="14" y="4" width="4" height="16"></rect>
    `;
    mainPlayIcon.innerHTML = pauseSvg;
    if (lyricsPlayIcon) lyricsPlayIcon.innerHTML = pauseSvg;
    playerThumb.classList.add('playing');
  } else {
    const playSvg = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    mainPlayIcon.innerHTML = playSvg;
    if (lyricsPlayIcon) lyricsPlayIcon.innerHTML = playSvg;
    playerThumb.classList.remove('playing');
  }
  updateActiveCards();
}

function updateActiveCards() {
  AUDIOS_DATA.forEach((item, idx) => {
    const card = document.getElementById(`card-${idx}`);
    if (!card) return;
    const playBtnSvg = card.querySelector('.track-play-btn svg');
    if (!playBtnSvg) return;
    if (idx === currentTrackIndex && isPlaying) {
      card.classList.add('active');
      playBtnSvg.innerHTML = `
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      `;
    } else {
      card.classList.remove('active');
      if (!card.querySelector('.card-lock-btn')) {
        playBtnSvg.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
      }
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
if (btnLyricsPlay) {
  btnLyricsPlay.addEventListener('click', togglePlayPause);
}
if (btnMobileMenu && categoriesNav) {
  btnMobileMenu.addEventListener('click', () => {
    const isOpen = categoriesNav.classList.toggle('open');
    btnMobileMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

function shareAudioLink(item) {
  const url = `${window.location.origin}${window.location.pathname}?audio=${item.id}`;
  if (navigator.share) {
    navigator.share({ title: item.title, text: `Ouça "${item.title}" — Mulher Conectada`, url }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      const toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.innerHTML = `🔗 Link de <strong>"${item.title}"</strong> copiado! 🌸`;
      document.body.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 10);
      setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 2800);
    }).catch(() => {});
  }
}

function openSharedAudioFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const audioId = parseInt(params.get('audio'), 10);
  if (!audioId) return;
  const idx = AUDIOS_DATA.findIndex(a => a.id === audioId);
  if (idx === -1) return;
  const item = AUDIOS_DATA[idx];
  if (isAudioUnlocked(item) && !item.isPremium && item.src) {
    playTrack(idx);
    const card = document.getElementById(`card-${idx}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Inicia aplicação
renderCategories();
renderGrid();
setupCreatorDashboard();
openSharedAudioFromUrl();

// =========================================
// Painel da Criadora (Visível apenas localmente)
// =========================================
function setupCreatorDashboard() {
  const isLocal = window.location.protocol === 'file:' || 
                  window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1';
  if (!isLocal) return;

  const container = document.getElementById('creatorBadgeContainer');
  if (!container) return;

  container.innerHTML = `
    <button class="creator-btn" id="btnOpenCreatorPanel" title="Ver progresso de produção dos áudios">
      📋 Painel da Criadora
    </button>
  `;

  document.getElementById('btnOpenCreatorPanel').addEventListener('click', showCreatorModal);
}

function showCreatorModal() {
  const modal = document.createElement('div');
  modal.className = 'premium-modal open';

  const readyAudios = AUDIOS_DATA.filter(a => a.available && a.src);
  const scheduledAudios = AUDIOS_DATA.filter(a => a.releaseDate && a.src);
  const standbyAudios = AUDIOS_DATA.filter(a => !a.available && !a.releaseDate && a.src);
  const missingAudios = AUDIOS_DATA.filter(a => !a.src);

  modal.innerHTML = `
    <div class="premium-backdrop"></div>
    <div class="premium-card creator-panel-card">
      <div class="premium-icon">📋</div>
      <span class="premium-tag">VISÃO EXCLUSIVA DA CRIADORA</span>
      <h3 style="font-size: 1.6rem; margin: 4px 0 14px;">Status de Gravação & Produção</h3>

      <div class="creator-summary-grid">
        <div class="creator-box box-ready">
          <strong>🟢 Ativos no Ar (${readyAudios.length})</strong>
          <ul>
            ${readyAudios.map(a => `<li>${a.title}</li>`).join('')}
          </ul>
        </div>

        <div class="creator-box box-scheduled">
          <strong>📅 Agendados (${scheduledAudios.length})</strong>
          <ul>
            ${scheduledAudios.map(a => `<li>${a.title} <em>(${a.releaseDateLabel})</em></li>`).join('')}
          </ul>
        </div>

        <div class="creator-box box-standby">
          <strong>🎙️ Gravados (Em Espera) (${standbyAudios.length})</strong>
          <ul>
            ${standbyAudios.map(a => `<li>${a.title} ${a.isPremium ? '👑' : ''}</li>`).join('')}
          </ul>
        </div>

        <div class="creator-box box-missing">
          <strong>📝 Falta Gravar (${missingAudios.length})</strong>
          <ul>
            ${missingAudios.map(a => `<li>${a.title} ${a.isPremium ? '👑' : ''}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="margin-top: 18px;">
        <button class="btn-close-premium" style="width: 100%;">Fechar Painel</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeFn = () => modal.remove();
  modal.querySelector('.premium-backdrop').addEventListener('click', closeFn);
  modal.querySelector('.btn-close-premium').addEventListener('click', closeFn);
}
