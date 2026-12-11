/**
 * Catálogo de Ciências 3D: submatérias e projetos, na ordem da lista geral (1 a 323; do 120 em diante, os temas acrescentados depois).
 * A URL de cada projeto é /<submatéria>/<projeto>/, igual às pastas.
 * Um projeto aparece como "Disponível" assim que a pasta dele ganha um index.html.
 */
import type { MateriaCatalogo } from './tipos-catalogo';

export const MATERIA: MateriaCatalogo = {
  "id": "ciencias",
  "nome": "Ciências",
  "chamada": [
    "Da célula ao Universo, ",
    "para girar e abrir",
    "."
  ],
  "frase": "Biologia, corpo humano, Terra e Universo, Física e Química em cenas 3D que o aluno gira, abre em corte e anima.",
  "submaterias": [
    {
      "slug": "celula-e-microscopia",
      "nome": "Célula e microscopia",
      "descricao": "A célula por dentro: organelas, membrana, divisão celular, DNA e microrganismos.",
      "projetos": [
        {
          "numero": 1,
          "slug": "celula-animal-e-vegetal",
          "titulo": "Célula animal × vegetal",
          "descricao": "Compare as duas células em corte e toque em cada parte para ver o que ela faz."
        },
        {
          "numero": 2,
          "slug": "membrana-plasmatica",
          "titulo": "Membrana plasmática",
          "descricao": "Transporte passivo e ativo, bomba de sódio-potássio, endocitose e exocitose."
        },
        {
          "numero": 3,
          "slug": "divisao-celular",
          "titulo": "Divisão celular",
          "descricao": "Mitose e meiose fase a fase, com linha do tempo arrastável."
        },
        {
          "numero": 4,
          "slug": "do-dna-a-proteina",
          "titulo": "Do DNA à proteína",
          "descricao": "Dupla hélice que gira e desenrola; transcrição e tradução no ribossomo."
        },
        {
          "numero": 5,
          "slug": "bacteria-virus-fungo-protozoario",
          "titulo": "Bactéria, vírus, fungo e protozoário",
          "descricao": "Compare as estruturas e veja um vírus invadindo uma célula."
        },
        {
          "numero": 6,
          "slug": "microscopio-virtual",
          "titulo": "Microscópio virtual",
          "descricao": "Lâminas de cebola, sangue e folha, com foco e zoom."
        },
        {
          "numero": 174,
          "slug": "tecidos-do-corpo",
          "titulo": "Tecidos do corpo",
          "descricao": "Epitelial, conjuntivo, muscular e nervoso ao microscópio."
        },
        {
          "numero": 175,
          "slug": "proteinas-e-enzimas",
          "titulo": "Proteínas e enzimas",
          "descricao": "A forma da proteína e a enzima que encaixa como chave."
        },
        {
          "numero": 176,
          "slug": "biotecnologia",
          "titulo": "Biotecnologia",
          "descricao": "DNA recombinante, transgênicos, clonagem e edição de genes."
        }
      ]
    },
    {
      "slug": "corpo-humano",
      "nome": "Corpo humano",
      "descricao": "Os sistemas do corpo humano, masculino e feminino, em camadas que se ligam e desligam.",
      "projetos": [
        {
          "numero": 7,
          "slug": "corpo-humano-sistemas",
          "titulo": "Corpo humano: todos os sistemas",
          "descricao": "Corpo masculino e feminino com camadas: ósseo, muscular, nervoso, circulatório e mais."
        },
        {
          "numero": 8,
          "slug": "coracao",
          "titulo": "Coração batendo",
          "descricao": "Câmaras, válvulas e o caminho do sangue."
        },
        {
          "numero": 9,
          "slug": "viagem-do-alimento",
          "titulo": "Viagem do alimento",
          "descricao": "Da boca ao intestino, com as enzimas agindo."
        },
        {
          "numero": 10,
          "slug": "pulmao-e-hematose",
          "titulo": "Pulmão e hematose",
          "descricao": "Respiração animada e alvéolos ampliados."
        },
        {
          "numero": 11,
          "slug": "neuronio-e-sinapse",
          "titulo": "Neurônio e sinapse",
          "descricao": "Impulso nervoso e neurotransmissores."
        },
        {
          "numero": 12,
          "slug": "olho-e-ouvido",
          "titulo": "Olho e ouvido",
          "descricao": "Visão e audição, com simulação de miopia e hipermetropia."
        },
        {
          "numero": 13,
          "slug": "sistema-imunologico",
          "titulo": "Sistema imunológico",
          "descricao": "Defesa contra patógenos e como a vacina funciona."
        },
        {
          "numero": 14,
          "slug": "desenvolvimento-embrionario",
          "titulo": "Desenvolvimento embrionário",
          "descricao": "Da fecundação ao feto, semana a semana."
        },
        {
          "numero": 15,
          "slug": "dentes-e-higiene-bucal",
          "titulo": "Dentes e higiene bucal",
          "descricao": "Tipos de dente e como a cárie se forma."
        },
        {
          "numero": 120,
          "slug": "ossos-e-musculos",
          "titulo": "Ossos e músculos",
          "descricao": "Esqueleto, articulações e como os músculos puxam os ossos."
        },
        {
          "numero": 121,
          "slug": "sistema-urinario",
          "titulo": "Rins e sistema urinário",
          "descricao": "Como o sangue é filtrado e a urina se forma."
        },
        {
          "numero": 122,
          "slug": "puberdade-e-reproducao",
          "titulo": "Puberdade e sistema reprodutor",
          "descricao": "As mudanças do corpo na adolescência e os órgãos da reprodução."
        },
        {
          "numero": 170,
          "slug": "alimentacao-e-nutricao",
          "titulo": "Alimentação e nutrição",
          "descricao": "Grupos de alimentos, nutrientes e um prato equilibrado."
        },
        {
          "numero": 171,
          "slug": "sistema-endocrino",
          "titulo": "Hormônios e sistema endócrino",
          "descricao": "As glândulas e os recados que elas mandam pelo sangue."
        },
        {
          "numero": 233,
          "slug": "sangue-e-circulacao",
          "titulo": "Sangue e circulação",
          "descricao": "Hemácias, plaquetas, vasos sanguíneos e tipos de sangue."
        },
        {
          "numero": 234,
          "slug": "encefalo-e-sistema-nervoso",
          "titulo": "Encéfalo e sistema nervoso",
          "descricao": "Cérebro, medula e nervos: quem comanda o corpo."
        },
        {
          "numero": 235,
          "slug": "pele-e-sentidos",
          "titulo": "Pele, tato, olfato e paladar",
          "descricao": "Como sentimos o calor, os cheiros e os sabores."
        },
        {
          "numero": 236,
          "slug": "saude-e-doencas",
          "titulo": "Saúde, doenças e saneamento",
          "descricao": "Dengue, verminoses, vacinas e água tratada."
        },
        {
          "numero": 237,
          "slug": "sexualidade-e-prevencao",
          "titulo": "Sexualidade e prevenção",
          "descricao": "Métodos contraceptivos e infecções sexualmente transmissíveis."
        }
      ]
    },
    {
      "slug": "seres-vivos-e-ambiente",
      "nome": "Seres vivos e ambiente",
      "descricao": "Plantas, ciclos de vida, ecossistemas, biomas brasileiros, evolução e genética.",
      "projetos": [
        {
          "numero": 16,
          "slug": "planta-por-dentro",
          "titulo": "Planta por dentro",
          "descricao": "Raiz, caule, folha e flor, com fotossíntese animada."
        },
        {
          "numero": 17,
          "slug": "ciclos-de-vida",
          "titulo": "Ciclos de vida",
          "descricao": "Borboleta, sapo e semente germinando."
        },
        {
          "numero": 18,
          "slug": "cadeia-e-teia-alimentar",
          "titulo": "Cadeia e teia alimentar",
          "descricao": "Remova uma espécie e veja o efeito no ecossistema."
        },
        {
          "numero": 19,
          "slug": "biomas-brasileiros",
          "titulo": "Biomas brasileiros",
          "descricao": "Passeio 3D com fauna e flora clicáveis."
        },
        {
          "numero": 20,
          "slug": "classificacao-dos-seres-vivos",
          "titulo": "Classificação dos seres vivos",
          "descricao": "Árvore filogenética navegável."
        },
        {
          "numero": 21,
          "slug": "evolucao",
          "titulo": "Evolução",
          "descricao": "Seleção natural simulada e evolução dos hominídeos."
        },
        {
          "numero": 22,
          "slug": "genetica",
          "titulo": "Genética",
          "descricao": "Cruzamentos de Mendel e gerador de heredograma."
        },
        {
          "numero": 23,
          "slug": "ciclos-biogeoquimicos",
          "titulo": "Ciclos biogeoquímicos",
          "descricao": "Água, carbono e nitrogênio."
        },
        {
          "numero": 123,
          "slug": "fotossintese-e-respiracao",
          "titulo": "Fotossíntese e respiração",
          "descricao": "A folha que fabrica alimento e a célula que o queima."
        },
        {
          "numero": 124,
          "slug": "flor-polinizacao-e-semente",
          "titulo": "Flor, polinização e semente",
          "descricao": "Da flor ao fruto, com a ajuda das abelhas e do vento."
        },
        {
          "numero": 125,
          "slug": "invertebrados",
          "titulo": "Animais invertebrados",
          "descricao": "Esponjas, minhocas, moluscos, insetos e estrelas-do-mar."
        },
        {
          "numero": 126,
          "slug": "vertebrados",
          "titulo": "Animais vertebrados",
          "descricao": "Peixes, anfíbios, répteis, aves e mamíferos lado a lado."
        },
        {
          "numero": 172,
          "slug": "fosseis",
          "titulo": "Fósseis e a idade da Terra",
          "descricao": "Como um ser vivo vira pedra e o que as camadas de rocha contam."
        },
        {
          "numero": 173,
          "slug": "relacoes-ecologicas",
          "titulo": "Relações ecológicas",
          "descricao": "Predação, parasitismo, mutualismo, competição e outras."
        },
        {
          "numero": 177,
          "slug": "grupos-de-plantas",
          "titulo": "Grupos de plantas",
          "descricao": "Musgos, samambaias, pinheiros e plantas com flor."
        },
        {
          "numero": 178,
          "slug": "origem-da-vida",
          "titulo": "Origem da vida",
          "descricao": "As hipóteses sobre como surgiram os primeiros seres vivos."
        },
        {
          "numero": 179,
          "slug": "sucessao-ecologica",
          "titulo": "Sucessão ecológica",
          "descricao": "Da rocha nua à floresta, passo a passo."
        },
        {
          "numero": 238,
          "slug": "germinacao",
          "titulo": "Germinação e crescimento da planta",
          "descricao": "Da semente ao broto: água, luz e solo."
        },
        {
          "numero": 239,
          "slug": "leis-de-mendel",
          "titulo": "Leis de Mendel",
          "descricao": "As ervilhas de Mendel e o quadro de cruzamentos."
        },
        {
          "numero": 240,
          "slug": "selecao-natural",
          "titulo": "Seleção natural",
          "descricao": "Variação, ambiente e sobrevivência ao longo das gerações."
        },
        {
          "numero": 241,
          "slug": "recife-de-coral",
          "titulo": "Recife de coral e vida marinha",
          "descricao": "Um ecossistema do mar e o branqueamento dos corais."
        },
        {
          "numero": 242,
          "slug": "extincao-e-conservacao",
          "titulo": "Animais ameaçados e conservação",
          "descricao": "Por que espécies somem e como protegê-las."
        }
      ]
    },
    {
      "slug": "terra-e-universo",
      "nome": "Terra e Universo",
      "descricao": "Sistema Solar, fases da Lua, estações do ano, sombras e a vida das estrelas.",
      "projetos": [
        {
          "numero": 24,
          "slug": "sistema-solar",
          "titulo": "Sistema Solar",
          "descricao": "Escala ajustável, órbitas e rotação."
        },
        {
          "numero": 25,
          "slug": "fases-da-lua-e-eclipses",
          "titulo": "Fases da Lua e eclipses",
          "descricao": "Mova Sol, Terra e Lua e veja o resultado."
        },
        {
          "numero": 26,
          "slug": "estacoes-do-ano",
          "titulo": "Estações do ano",
          "descricao": "Inclinação do eixo e incidência da luz solar."
        },
        {
          "numero": 27,
          "slug": "dia-noite-e-sombra",
          "titulo": "Dia, noite e sombra",
          "descricao": "Movimento aparente do Sol e as sombras ao longo do dia."
        },
        {
          "numero": 28,
          "slug": "ciclo-de-vida-das-estrelas",
          "titulo": "Ciclo de vida das estrelas",
          "descricao": "Da nebulosa ao buraco negro."
        },
        {
          "numero": 127,
          "slug": "mares",
          "titulo": "Marés e a Lua",
          "descricao": "Por que o mar sobe e desce duas vezes por dia."
        },
        {
          "numero": 128,
          "slug": "via-lactea-e-galaxias",
          "titulo": "Via Láctea e galáxias",
          "descricao": "Onde o Sistema Solar fica na nossa galáxia."
        },
        {
          "numero": 129,
          "slug": "satelites-e-foguetes",
          "titulo": "Satélites e foguetes",
          "descricao": "Como um foguete sobe e um satélite fica em órbita."
        },
        {
          "numero": 243,
          "slug": "o-sol",
          "titulo": "O Sol por dentro",
          "descricao": "Núcleo, manchas solares e o vento solar."
        },
        {
          "numero": 244,
          "slug": "constelacoes",
          "titulo": "Constelações e o céu noturno",
          "descricao": "Cruzeiro do Sul, Órion e como achar o sul pelas estrelas."
        },
        {
          "numero": 245,
          "slug": "cometas-e-asteroides",
          "titulo": "Cometas, asteroides e meteoros",
          "descricao": "Os corpos pequenos do Sistema Solar."
        },
        {
          "numero": 246,
          "slug": "exploracao-espacial",
          "titulo": "Exploração espacial",
          "descricao": "Sondas, telescópios, estação espacial e robôs em Marte."
        }
      ]
    },
    {
      "slug": "fisica",
      "nome": "Física",
      "descricao": "Movimento, forças, energia, ondas, luz, eletricidade, magnetismo e calor em simulações.",
      "projetos": [
        {
          "numero": 29,
          "slug": "movimento",
          "titulo": "Movimento",
          "descricao": "MRU, MRUV e lançamento oblíquo com parâmetros ajustáveis."
        },
        {
          "numero": 30,
          "slug": "leis-de-newton",
          "titulo": "Leis de Newton",
          "descricao": "Plano inclinado, atrito e vetores de força em 3D."
        },
        {
          "numero": 31,
          "slug": "energia-montanha-russa",
          "titulo": "Energia na montanha-russa",
          "descricao": "Energia cinética e potencial em tempo real."
        },
        {
          "numero": 32,
          "slug": "maquinas-simples",
          "titulo": "Máquinas simples",
          "descricao": "Alavanca, roldana e engrenagem."
        },
        {
          "numero": 33,
          "slug": "ondas-e-som",
          "titulo": "Ondas e som",
          "descricao": "Frequência, amplitude e efeito Doppler."
        },
        {
          "numero": 34,
          "slug": "optica",
          "titulo": "Óptica",
          "descricao": "Espelhos, lentes, refração, prisma e arco-íris."
        },
        {
          "numero": 35,
          "slug": "circuitos-eletricos",
          "titulo": "Circuitos elétricos",
          "descricao": "Monte o circuito e veja os elétrons em movimento."
        },
        {
          "numero": 36,
          "slug": "magnetismo",
          "titulo": "Magnetismo",
          "descricao": "Ímãs, bússola, motor e gerador."
        },
        {
          "numero": 37,
          "slug": "usinas-de-energia",
          "titulo": "Usinas de energia por dentro",
          "descricao": "Hidrelétrica, eólica, solar e nuclear."
        },
        {
          "numero": 38,
          "slug": "termodinamica",
          "titulo": "Termodinâmica",
          "descricao": "Motor a combustão em corte, geladeira e dilatação."
        },
        {
          "numero": 39,
          "slug": "gravitacao",
          "titulo": "Gravitação",
          "descricao": "Órbitas de satélites e as Leis de Kepler."
        },
        {
          "numero": 40,
          "slug": "pressao-e-empuxo",
          "titulo": "Pressão e empuxo",
          "descricao": "Objetos que boiam ou afundam e prensa hidráulica."
        },
        {
          "numero": 130,
          "slug": "espectro-eletromagnetico",
          "titulo": "Espectro eletromagnético",
          "descricao": "Rádio, micro-ondas, luz, raio X: as ondas que não vemos."
        },
        {
          "numero": 131,
          "slug": "energia-em-casa",
          "titulo": "Energia elétrica em casa",
          "descricao": "Do poste à tomada: consumo, conta de luz e segurança."
        },
        {
          "numero": 180,
          "slug": "lancamento-obliquo",
          "titulo": "Lançamento oblíquo",
          "descricao": "A trajetória em parábola de uma bola chutada."
        },
        {
          "numero": 181,
          "slug": "pendulo-e-mhs",
          "titulo": "Pêndulo e movimento harmônico",
          "descricao": "Período, amplitude e o vaivém que se repete."
        },
        {
          "numero": 182,
          "slug": "eletrostatica",
          "titulo": "Eletrostática e campo elétrico",
          "descricao": "Cargas, atração, repulsão e linhas de campo."
        },
        {
          "numero": 183,
          "slug": "motor-e-gerador",
          "titulo": "Indução: motor e gerador",
          "descricao": "Ímã e bobina transformando movimento em eletricidade."
        },
        {
          "numero": 184,
          "slug": "fisica-moderna",
          "titulo": "Física moderna",
          "descricao": "Efeito fotoelétrico, fótons e o átomo de Bohr."
        },
        {
          "numero": 247,
          "slug": "calor-e-temperatura",
          "titulo": "Calor e temperatura",
          "descricao": "Condução, convecção, irradiação e o equilíbrio térmico."
        },
        {
          "numero": 248,
          "slug": "cores-e-luz",
          "titulo": "Cores, luz e arco-íris",
          "descricao": "A luz branca que se divide e as cores que enxergamos."
        },
        {
          "numero": 249,
          "slug": "atrito-e-plano-inclinado",
          "titulo": "Atrito e plano inclinado",
          "descricao": "O que segura e o que faz escorregar."
        },
        {
          "numero": 250,
          "slug": "colisoes",
          "titulo": "Colisões e quantidade de movimento",
          "descricao": "Batidas, recuos e a conservação do movimento."
        },
        {
          "numero": 251,
          "slug": "energias-renovaveis",
          "titulo": "Energia solar e eólica",
          "descricao": "Painéis e turbinas transformando sol e vento em eletricidade."
        }
      ]
    },
    {
      "slug": "quimica",
      "nome": "Química",
      "descricao": "Átomos, moléculas, tabela periódica, reações e laboratório virtual.",
      "projetos": [
        {
          "numero": 41,
          "slug": "estados-da-materia",
          "titulo": "Estados da matéria",
          "descricao": "Moléculas se agitando conforme a temperatura muda."
        },
        {
          "numero": 42,
          "slug": "modelos-atomicos",
          "titulo": "Modelos atômicos",
          "descricao": "De Dalton ao modelo quântico."
        },
        {
          "numero": 43,
          "slug": "tabela-periodica",
          "titulo": "Tabela periódica 3D",
          "descricao": "Átomo, usos no cotidiano e propriedades de cada elemento."
        },
        {
          "numero": 44,
          "slug": "ligacoes-quimicas-e-geometria-molecular",
          "titulo": "Ligações e geometria molecular",
          "descricao": "Monte moléculas e gire em 3D."
        },
        {
          "numero": 45,
          "slug": "reacoes-quimicas",
          "titulo": "Reações químicas",
          "descricao": "Balanceamento visual com átomos se rearranjando."
        },
        {
          "numero": 46,
          "slug": "laboratorio-virtual",
          "titulo": "Laboratório virtual",
          "descricao": "Misturas, separação, titulação e pH."
        },
        {
          "numero": 47,
          "slug": "quimica-organica",
          "titulo": "Química orgânica",
          "descricao": "Cadeias carbônicas e isômeros que se podem girar."
        },
        {
          "numero": 48,
          "slug": "eletroquimica",
          "titulo": "Eletroquímica",
          "descricao": "Pilha de Daniell e eletrólise animadas."
        },
        {
          "numero": 132,
          "slug": "misturas-e-separacao",
          "titulo": "Misturas e separação",
          "descricao": "Filtrar, decantar, destilar: separando o que foi misturado."
        },
        {
          "numero": 133,
          "slug": "acidos-bases-e-ph",
          "titulo": "Ácidos, bases e pH",
          "descricao": "A escala de pH com coisas da cozinha e do banheiro."
        },
        {
          "numero": 185,
          "slug": "radioatividade",
          "titulo": "Radioatividade e energia nuclear",
          "descricao": "Decaimento, meia-vida, fissão e fusão."
        },
        {
          "numero": 186,
          "slug": "solucoes-e-concentracao",
          "titulo": "Soluções e concentração",
          "descricao": "Soluto, solvente, diluição e saturação."
        },
        {
          "numero": 187,
          "slug": "cinetica-quimica",
          "titulo": "Cinética química",
          "descricao": "O que deixa uma reação mais rápida ou mais lenta."
        },
        {
          "numero": 188,
          "slug": "equilibrio-quimico",
          "titulo": "Equilíbrio químico",
          "descricao": "Reações que vão e voltam ao mesmo tempo."
        },
        {
          "numero": 189,
          "slug": "isomeria",
          "titulo": "Isomeria",
          "descricao": "Moléculas com a mesma fórmula e formas diferentes."
        },
        {
          "numero": 190,
          "slug": "polimeros",
          "titulo": "Polímeros e plásticos",
          "descricao": "Monômeros em corrente: plásticos, borracha e DNA."
        },
        {
          "numero": 252,
          "slug": "transformacoes-fisicas-e-quimicas",
          "titulo": "Transformações físicas e químicas",
          "descricao": "Derreter, queimar, enferrujar: o que muda de verdade."
        },
        {
          "numero": 253,
          "slug": "densidade",
          "titulo": "Densidade",
          "descricao": "Por que uns objetos boiam e outros afundam."
        },
        {
          "numero": 254,
          "slug": "tratamento-de-agua",
          "titulo": "Tratamento de água",
          "descricao": "Da represa à torneira, passo a passo numa estação."
        },
        {
          "numero": 255,
          "slug": "combustao-e-combustiveis",
          "titulo": "Combustão e combustíveis",
          "descricao": "O triângulo do fogo, gasolina, etanol e gás."
        },
        {
          "numero": 256,
          "slug": "petroleo-e-refinaria",
          "titulo": "Petróleo e refinaria",
          "descricao": "A torre de destilação que separa o petróleo."
        },
        {
          "numero": 257,
          "slug": "gases",
          "titulo": "Gases e suas leis",
          "descricao": "Pressão, volume e temperatura de um gás."
        },
        {
          "numero": 258,
          "slug": "mol-e-quantidades",
          "titulo": "Mol e quantidades",
          "descricao": "Contar átomos aos bilhões: massa molar e mol."
        }
      ]
    }
  ]
};
