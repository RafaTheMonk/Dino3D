// Roster dos dinos (ESM). Portado do BotWhatsapp (commands/dino-roster.js).
// Cada dino: nome, forca (base), variacao (amplitude do roll), emoji, arquivo
// (referencia da arte 2D original — no jogo 3D vira a chave do modelo glTF),
// tipo (aquatico|terrestre|aereo) e traco. O campo "fato" é sabor/lore.

export const dinossauros = [
  {
    "nome": "Predator X",
    "forca": 110,
    "variacao": 20,
    "emoji": "🌊",
    "arquivo": "predatorx.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Tinha a maior mordida de qualquer ser pré-histórico conhecido, 4x mais poderosa que o T-Rex. Dominava os mares do Jurássico sem rival."
  },
  {
    "nome": "Livyatan melvillei",
    "forca": 108,
    "variacao": 18,
    "emoji": "🐳",
    "arquivo": "livyatan.png",
    "tipo": "aquatico",
    "traco": "rugido",
    "fato": "Baleia ancestral com dentes de 36cm, o maior dente funcional já descoberto. Caçava outras baleias gigantes nos oceanos do Mioceno."
  },
  {
    "nome": "Megalodon",
    "forca": 107,
    "variacao": 18,
    "emoji": "🦈",
    "arquivo": "megalodon.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "O maior tubarão da história: 18 metros e dentes de 18cm. Força de mordida estimada em 182.000 newtons, três vezes o T-Rex."
  },
  {
    "nome": "Argentinosaurus",
    "forca": 105,
    "variacao": 20,
    "emoji": "🦴",
    "arquivo": "argentinosaurus.png",
    "tipo": "terrestre",
    "traco": "colosso",
    "fato": "O maior dinossauro já registrado, entre 70 e 80 toneladas. Seus passos causavam tremores sentidos a quilômetros de distância."
  },
  {
    "nome": "Patagotitan mayorum",
    "forca": 103,
    "variacao": 17,
    "emoji": "🏔️",
    "arquivo": "patagotitan.png",
    "tipo": "terrestre",
    "traco": "colosso",
    "fato": "O maior dinossauro com esqueleto completo: 69 toneladas e 37 metros. Seu fêmur sozinho pesa mais de 500 kg."
  },
  {
    "nome": "Sarcosuchus imperator",
    "forca": 102,
    "variacao": 16,
    "emoji": "🐊",
    "arquivo": "sarcosuchus.png",
    "tipo": "aquatico",
    "traco": "emboscada",
    "fato": "Imperador Crocodilo de Carne - 12 metros, 8 toneladas e 112 dentes. Emboscava dinossauros nas margens dos rios cretáceos."
  },
  {
    "nome": "Dreadnoughtus",
    "forca": 101,
    "variacao": 18,
    "emoji": "⚓",
    "arquivo": "dreadnoughtus.png",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Seu nome significa \"não teme nada\". Com 65 toneladas, nenhum predador ousava desafiá-lo, era invulnerável pelo tamanho."
  },
  {
    "nome": "Titanoboa",
    "forca": 100,
    "variacao": 15,
    "emoji": "🐍",
    "arquivo": "titanoboa.png",
    "tipo": "aquatico",
    "traco": "emboscada",
    "fato": "A maior cobra que já existiu, 13 metros e largura do corpo equivalente a um adulto humano. Caçava crocodilos inteiros."
  },
  {
    "nome": "Purussaurus brasiliensis",
    "forca": 99,
    "variacao": 17,
    "emoji": "💀",
    "arquivo": "purussaurus.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Jacaré gigante de 12 metros com mordida estimada em 72.000 newtons, o registro mais alto de força de mordida já calculado."
  },
  {
    "nome": "Basilosaurus",
    "forca": 97,
    "variacao": 15,
    "emoji": "🌊",
    "arquivo": "basilosaurus.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Baleia primitiva de 18 metros que dominava os oceanos do Eoceno. Apesar do nome, não era réptil - era o ápice absoluto dos mares."
  },
  {
    "nome": "Kronosaurus",
    "forca": 96,
    "variacao": 15,
    "emoji": "🌊",
    "arquivo": "kronosaurus.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Pliossauro de 10 metros com crânio de quase 3 metros - maior que o de um T-Rex - e dentes capazes de triturar tartarugas marinhas inteiras."
  },
  {
    "nome": "T-Rex",
    "forca": 95,
    "variacao": 12,
    "emoji": "🦖",
    "arquivo": "trex.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Tinha a mordida mais poderosa de qualquer animal terrestre - 57.000 newtons de força, capaz de esmagar ossos."
  },
  {
    "nome": "Shastasaurus",
    "forca": 93,
    "variacao": 13,
    "emoji": "🐋",
    "arquivo": "shastasaurus.png",
    "tipo": "aquatico",
    "traco": "colosso",
    "fato": "O maior réptil marinho já descoberto: 21 metros de comprimento, sugava presas como um aspirador biológico nas profundezas do Triássico."
  },
  {
    "nome": "Spinosaurus",
    "forca": 93,
    "variacao": 12,
    "emoji": "🦕",
    "arquivo": "spinosaurus.jpg",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Era maior que o T-Rex e caçava tanto na terra quanto na água, se alimentando principalmente de peixes gigantes."
  },
  {
    "nome": "Tylosaurus",
    "forca": 91,
    "variacao": 12,
    "emoji": "🌊",
    "arquivo": "tylosaurus.png",
    "tipo": "aquatico",
    "traco": "emboscada",
    "fato": "Mosassauro de 14 metros que usava o focinho rígido como aríete para atordoar presas antes de devorá-las inteiras."
  },
  {
    "nome": "Liopleurodon",
    "forca": 90,
    "variacao": 12,
    "emoji": "🐊",
    "arquivo": "liopleurodon.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Tinha olfato direcional como o de um tubarão, detectando sangue na água e localizando a direção exata da presa a grande distância."
  },
  {
    "nome": "Dunkleosteus",
    "forca": 89,
    "variacao": 13,
    "emoji": "🛡️",
    "arquivo": "dunkleosteus.png",
    "tipo": "aquatico",
    "traco": "couraca",
    "fato": "Não tinha dentes - usava lâminas ósseas que funcionavam como uma guilhotina, com força de mordida comparável à do T-Rex e abertura instantânea da boca."
  },
  {
    "nome": "Giganotosaurus",
    "forca": 88,
    "variacao": 10,
    "emoji": "🦖",
    "arquivo": "giganotosaurus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Um dos maiores predadores da América do Sul - caçava em grupo e rivalizava com o T-Rex em tamanho."
  },
  {
    "nome": "Mosasaurus",
    "forca": 87,
    "variacao": 10,
    "emoji": "🐊",
    "arquivo": "mosasaurus.jpg",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Dominava os oceanos do Cretáceo, atingia 17 metros e engolia presas inteiras com mandíbulas duplas articuladas."
  },
  {
    "nome": "Xiphactinus",
    "forca": 87,
    "variacao": 11,
    "emoji": "🐟",
    "arquivo": "xiphactinus.png",
    "tipo": "aquatico",
    "traco": "furia",
    "fato": "Peixe predador de 6 metros conhecido como peixe-buldogue. Fósseis mostram exemplares que morreram engolindo presas grandes demais, inteiras."
  },
  {
    "nome": "Helicoprion",
    "forca": 86,
    "variacao": 12,
    "emoji": "🦈",
    "arquivo": "helicoprion.png",
    "tipo": "aquatico",
    "traco": "predador",
    "fato": "Tinha uma 'serra circular' de dentes em espiral na mandíbula - uma das anatomias mais bizarras já encontradas, que intrigou cientistas por um século."
  },
  {
    "nome": "Carcharodontosaurus",
    "forca": 84,
    "variacao": 9,
    "emoji": "🦷",
    "arquivo": "carcharo.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Tinha dentes serrilhados como um tubarão-branco, perfeitos para cortar carne com precisão cirúrgica."
  },
  {
    "nome": "Elasmosaurus",
    "forca": 84,
    "variacao": 9,
    "emoji": "🐍",
    "arquivo": "elasmosaurus.png",
    "tipo": "aquatico",
    "traco": "emboscada",
    "fato": "Tinha o pescoço mais longo de qualquer animal: 7 metros e 72 vértebras, mais da metade do seu corpo total, usado para emboscar cardumes por baixo."
  },
  {
    "nome": "Mapusaurus",
    "forca": 83,
    "variacao": 9,
    "emoji": "🦖",
    "arquivo": "mapusaurus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Caçava em matilha e era especializado em abater os maiores sauropodes da Patagônia argentina."
  },
  {
    "nome": "Cameroceras",
    "forca": 83,
    "variacao": 10,
    "emoji": "🦑",
    "arquivo": "cameroceras.png",
    "tipo": "aquatico",
    "traco": "instinto",
    "fato": "Cefalópode gigante de concha reta com 6 metros, o maior predador dos mares de 470 milhões de anos atrás, muito antes dos dinossauros existirem."
  },
  {
    "nome": "Archelon",
    "forca": 82,
    "variacao": 8,
    "emoji": "🐢",
    "arquivo": "archelon.png",
    "tipo": "aquatico",
    "traco": "couraca",
    "fato": "A maior tartaruga marinha que já existiu: 4,6 metros de uma nadadeira à outra e mais de 2 toneladas, com um bico capaz de esmagar conchas."
  },
  {
    "nome": "Triceratops",
    "forca": 81,
    "variacao": 8,
    "emoji": "🦏",
    "arquivo": "triceratops.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Seus três chifres podiam atingir 1 metro e eram capazes de perfurar o couro de um T-Rex em carga frontal."
  },
  {
    "nome": "Allosaurus",
    "forca": 78,
    "variacao": 8,
    "emoji": "🦖",
    "arquivo": "allosaurus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Era o predador dominante do Jurássico, caçando sauropodes muito maiores usando táticas de emboscada."
  },
  {
    "nome": "Ankylosaurus",
    "forca": 77,
    "variacao": 7,
    "emoji": "🛡️",
    "arquivo": "ankylosaurus.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Sua cauda em forma de maça pesava centenas de quilos e podia quebrar ossos de predadores com um único golpe."
  },
  {
    "nome": "Brachiosaurus",
    "forca": 75,
    "variacao": 7,
    "emoji": "🦕",
    "arquivo": "brachiosaurus.jpg",
    "tipo": "terrestre",
    "traco": "colosso",
    "fato": "Pesava mais de 60 toneladas e seu pescoço de 9 metros lhe permitia alcançar o topo das árvores mais altas."
  },
  {
    "nome": "Carnotaurus",
    "forca": 74,
    "variacao": 8,
    "emoji": "🐂",
    "arquivo": "carnotaurus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Era o carnívoro grande mais rápido que existiu, atingindo até 56 km/h com seus poderosos membros traseiros."
  },
  {
    "nome": "Torvosaurus",
    "forca": 73,
    "variacao": 7,
    "emoji": "🦖",
    "arquivo": "torvosaurus.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Era o maior predador do Jurássico europeu, com dentes de 10cm e mandíbulas capazes de triturar ossos."
  },
  {
    "nome": "Quetzalcoatlus",
    "forca": 71,
    "variacao": 6,
    "emoji": "🦅",
    "arquivo": "quetzalcoatlus.jpg",
    "tipo": "aereo",
    "traco": "emboscada",
    "fato": "Era do tamanho de uma girafa no chão e tinha envergadura de 11 metros - o maior ser voador já descoberto."
  },
  {
    "nome": "Styracosaurus",
    "forca": 70,
    "variacao": 6,
    "emoji": "🦏",
    "arquivo": "styracosaurus.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Tinha seis espinhos longos no escudo cervical além dos chifres do focinho, tornando qualquer ataque frontal suicida."
  },
  {
    "nome": "Utahraptor",
    "forca": 67,
    "variacao": 7,
    "emoji": "🦅",
    "arquivo": "utahraptor.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Era o maior raptor já existente, com garras de 23cm, caçando em grupo com estratégias sofisticadas."
  },
  {
    "nome": "Ceratosaurus",
    "forca": 66,
    "variacao": 6,
    "emoji": "🦖",
    "arquivo": "ceratosaurus.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Tinha um chifre nasal único entre os carnívoros e caçava presas aquáticas além de dinossauros menores."
  },
  {
    "nome": "Therizinosaurus",
    "forca": 64,
    "variacao": 6,
    "emoji": "🌿",
    "arquivo": "therizinosaurus.jpg",
    "tipo": "terrestre",
    "traco": "furia",
    "fato": "Tinha as maiores garras de qualquer animal já existente - até 1 metro de comprimento - mas era herbívoro."
  },
  {
    "nome": "Baryonyx",
    "forca": 63,
    "variacao": 6,
    "emoji": "🐟",
    "arquivo": "baryonyx.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Tinha garras de 31cm nas mãos e pescava como um urso, mergulhando o focinho na água para capturar peixes."
  },
  {
    "nome": "Megalosaurus",
    "forca": 62,
    "variacao": 5,
    "emoji": "🦖",
    "arquivo": "megalosaurus.jpg",
    "tipo": "terrestre",
    "traco": "predador",
    "fato": "Foi o primeiro dinossauro descrito pela ciência, em 1824, e dominava como predador no Jurássico europeu."
  },
  {
    "nome": "Stegosaurus",
    "forca": 62,
    "variacao": 5,
    "emoji": "🦔",
    "arquivo": "stegosaurus.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "As placas no dorso eram irrigadas de sangue para regular temperatura, e as caudas espinhosas afastavam predadores."
  },
  {
    "nome": "Diplodocus",
    "forca": 61,
    "variacao": 5,
    "emoji": "🦕",
    "arquivo": "diplodocus.jpg",
    "tipo": "terrestre",
    "traco": "rugido",
    "fato": "Sua cauda funcionava como chicote supersônico, produzindo um estrondo que afastava predadores a grande distância."
  },
  {
    "nome": "Pteranodon",
    "forca": 60,
    "variacao": 5,
    "emoji": "🦅",
    "arquivo": "pteranodon.jpg",
    "tipo": "aereo",
    "traco": "emboscada",
    "fato": "Não era dinossauro, mas o maior réptil voador do Cretáceo, dominando os céus com envergadura de 7 metros."
  },
  {
    "nome": "Dilophosaurus",
    "forca": 58,
    "variacao": 6,
    "emoji": "💦",
    "arquivo": "dilophosaurus.jpg",
    "tipo": "terrestre",
    "traco": "rugido",
    "fato": "Tinha duas cristas ósseas paralelas na cabeça, únicas entre os carnívoros, e era o maior predador do Jurássico inicial."
  },
  {
    "nome": "Plesiosaurus",
    "forca": 55,
    "variacao": 5,
    "emoji": "🐬",
    "arquivo": "plesiosaurus.jpg",
    "tipo": "aquatico",
    "traco": "instinto",
    "fato": "Tinha quatro nadadeiras que batia como asas para nadar, e pescoço longo para capturar peixes em alta velocidade."
  },
  {
    "nome": "Deinonychus",
    "forca": 54,
    "variacao": 6,
    "emoji": "🦅",
    "arquivo": "deinonychus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Sua descoberta em 1969 revolucionou a paleontologia, provando que dinossauros eram ágeis e inteligentes."
  },
  {
    "nome": "Pachycephalosaurus",
    "forca": 53,
    "variacao": 5,
    "emoji": "🪨",
    "arquivo": "pachycephalo.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Sua cúpula craniana de 25cm de espessura suportava colisões brutais em batalhas de território entre machos."
  },
  {
    "nome": "Velociraptor",
    "forca": 52,
    "variacao": 6,
    "emoji": "🦅",
    "arquivo": "velociraptor.jpg",
    "tipo": "terrestre",
    "traco": "instinto",
    "fato": "Era coberto de penas, tinha o tamanho de um peru e era mais inteligente que a maioria dos répteis do seu tempo."
  },
  {
    "nome": "Iguanodon",
    "forca": 50,
    "variacao": 5,
    "emoji": "🦎",
    "arquivo": "iguanodon.jpg",
    "tipo": "terrestre",
    "traco": "furia",
    "fato": "Tinha esporões nos polegares que usava como arma de defesa e foi o segundo dinossauro descrito pela ciência."
  },
  {
    "nome": "Parasaurolophus",
    "forca": 40,
    "variacao": 4,
    "emoji": "🎺",
    "arquivo": "parasaurolophus.jpg",
    "tipo": "terrestre",
    "traco": "rugido",
    "fato": "A crista oca no crânio era um instrumento natural que produzia sons graves audíveis por quilômetros de distância."
  },
  {
    "nome": "Protoceratops",
    "forca": 38,
    "variacao": 4,
    "emoji": "🦏",
    "arquivo": "protoceratops.jpg",
    "tipo": "terrestre",
    "traco": "couraca",
    "fato": "Lutava ferozmente contra Velociraptors - fósseis revelam duelos congelados no tempo nas areias da Mongólia."
  },
  {
    "nome": "Gallimimus",
    "forca": 35,
    "variacao": 4,
    "emoji": "🐦",
    "arquivo": "gallimimus.jpg",
    "tipo": "terrestre",
    "traco": "instinto",
    "fato": "Parecia um avestruz gigante e era um dos dinossauros mais rápidos, atingindo 70 km/h em velocidade máxima."
  },
  {
    "nome": "Archaeopteryx",
    "forca": 28,
    "variacao": 3,
    "emoji": "🐦",
    "arquivo": "archaeopteryx.jpg",
    "tipo": "aereo",
    "traco": "instinto",
    "fato": "Considerado o elo entre dinossauros e aves, tinha dentes, garras nas asas e penas ao mesmo tempo."
  },
  {
    "nome": "Microraptor",
    "forca": 26,
    "variacao": 3,
    "emoji": "🦅",
    "arquivo": "microraptor.jpg",
    "tipo": "aereo",
    "traco": "instinto",
    "fato": "Tinha quatro asas e planava entre árvores - foi um dos elos evolutivos entre dinossauros e aves modernas."
  },
  {
    "nome": "Compsognathus",
    "forca": 20,
    "variacao": 2,
    "emoji": "🐍",
    "arquivo": "compsognathus.jpg",
    "tipo": "terrestre",
    "traco": "emboscada",
    "fato": "Era do tamanho de um frango, mas um predador preciso que caçava lagartos e insetos com velocidade impressionante."
  }
];

export function getDino(nome) {
  return dinossauros.find((d) => d.nome === nome);
}

// Agrupa por tier a partir da forca base (mesma faixa do BotWhatsapp).
export function tierDe(forca) {
  if (forca >= 97) return "SS";
  if (forca >= 88) return "S";
  if (forca >= 80) return "A";
  if (forca >= 70) return "B";
  if (forca >= 60) return "C";
  if (forca >= 45) return "D";
  return "E";
}
