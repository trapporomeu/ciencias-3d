/**
 * As partes da célula: nome, em qual célula aparece, cor no 3D e o que faz.
 * Textos conferidos com livros didáticos de Ciências e Biologia (ensino
 * fundamental e médio). A cor é ilustrativa: organelas não têm essas cores.
 */
export type Onde = 'ambas' | 'animal' | 'vegetal';

export interface Parte {
  id: string;
  nome: string;
  onde: Onde;
  cor: string;
  texto: string;
}

export const PARTES: Parte[] = [
  {
    id: 'membrana',
    nome: 'Membrana plasmática',
    onde: 'ambas',
    cor: '#e9b7a0',
    texto: 'Película fina que envolve a célula e escolhe o que entra e o que sai.',
  },
  {
    id: 'parede',
    nome: 'Parede celular',
    onde: 'vegetal',
    cor: '#b6c98a',
    texto: 'Camada firme de celulose por fora da membrana. Dá forma à célula e a protege.',
  },
  {
    id: 'nucleo',
    nome: 'Núcleo',
    onde: 'ambas',
    cor: '#8b6fd6',
    texto: 'Guarda o DNA, que tem as informações da célula, e controla o que ela faz. É envolvido por uma membrana dupla cheia de poros.',
  },
  {
    id: 'nucleolo',
    nome: 'Nucléolo',
    onde: 'ambas',
    cor: '#43307f',
    texto: 'Região mais densa dentro do núcleo, onde se formam as partes dos ribossomos.',
  },
  {
    id: 're-rugoso',
    nome: 'Retículo endoplasmático rugoso',
    onde: 'ambas',
    cor: '#4f8fd6',
    texto: 'Bolsas achatadas cobertas de ribossomos, ligadas ao núcleo. Produz proteínas e as leva pela célula.',
  },
  {
    id: 're-liso',
    nome: 'Retículo endoplasmático liso',
    onde: 'ambas',
    cor: '#8ccbe6',
    texto: 'Rede de tubos sem ribossomos. Produz lipídios (gorduras) e ajuda a eliminar substâncias tóxicas.',
  },
  {
    id: 'ribossomos',
    nome: 'Ribossomos',
    onde: 'ambas',
    cor: '#2f3c8f',
    texto: 'Grãos minúsculos que fabricam as proteínas. Ficam soltos no citoplasma ou presos ao retículo rugoso.',
  },
  {
    id: 'golgi',
    nome: 'Complexo golgiense',
    onde: 'ambas',
    cor: '#e5ad35',
    texto: 'Pilha de bolsas achatadas. Recebe proteínas, termina de prepará-las, embala em vesículas e despacha.',
  },
  {
    id: 'mitocondria',
    nome: 'Mitocôndria',
    onde: 'ambas',
    cor: '#e2643c',
    texto: 'Faz a respiração celular: usa oxigênio para liberar a energia da glicose numa forma que a célula consegue usar (o ATP).',
  },
  {
    id: 'lisossomo',
    nome: 'Lisossomo',
    onde: 'animal',
    cor: '#c45a98',
    texto: 'Bolsinha cheia de enzimas que digerem o que a célula engole e as partes velhas dela. Nas plantas, o vacúolo faz boa parte desse trabalho.',
  },
  {
    id: 'centriolos',
    nome: 'Centríolos',
    onde: 'animal',
    cor: '#6d7c8e',
    texto: 'Dois cilindros feitos de tubinhos, um em ângulo reto com o outro. Ajudam a organizar a divisão da célula. A maioria das células vegetais não tem.',
  },
  {
    id: 'cloroplasto',
    nome: 'Cloroplasto',
    onde: 'vegetal',
    cor: '#3f9a3c',
    texto: 'Tem clorofila, o pigmento verde. Faz a fotossíntese: usa a luz para produzir glicose a partir de gás carbônico e água, liberando oxigênio.',
  },
  {
    id: 'vacuolo',
    nome: 'Vacúolo central',
    onde: 'vegetal',
    cor: '#8fcbe0',
    texto: 'Bolsa grande cheia de água e substâncias dissolvidas. Pode ocupar quase toda a célula e a mantém firme.',
  },
];

export const parte = (id: string): Parte => PARTES.find((p) => p.id === id)!;

export const ONDE_TEXTO: Record<Onde, string> = {
  ambas: 'Animal e vegetal',
  animal: 'Só na célula animal',
  vegetal: 'Só na célula vegetal',
};
