/*
 * CRÉDITOS deste projeto
 * - 3D: Three.js (MIT), camera-controls (MIT). Células modeladas em código.
 * - Fonte: Figtree (SIL Open Font License).
 * - Ícones: Puffy Filled, por Icons8 (https://icons8.com).
 * - Textos: conferidos com livros didáticos de Ciências e Biologia.
 */

/**
 * Célula animal × vegetal. A pessoa escolhe a célula (ou as duas lado a lado),
 * abre e fecha o corte e toca em cada parte para ver o que ela faz. A lista de
 * partes mostra o que existe em cada célula e deixa esconder qualquer uma.
 */
// O estilo (com a fonte) vem pelo <link> do index.html, para a página não abrir sem estilo.
import { celulaAnimal, celulaVegetal, type Celula } from './celula';
import { criarPalco } from './palco';
import { ONDE_TEXTO, PARTES, parte } from './partes';
import { movimentoReduzido, mudar, temaEscuro } from './preferencias';
import { dicaQueSome } from './dica';

type Modo = 'animal' | 'vegetal' | 'as-duas';
const telaPequena = (): boolean => matchMedia('(max-width: 820px)').matches;

const icones = import.meta.glob<string>('./icones/*.png', { eager: true, query: '?url', import: 'default' });
const urlIcone = (nome: string): string => icones[`./icones/${nome}.png`] ?? '';
function icone(nome: string): HTMLSpanElement {
  const el = document.createElement('span');
  el.className = 'icone';
  el.setAttribute('aria-hidden', 'true');
  el.style.setProperty('--icone', `url("${urlIcone(nome)}")`);
  return el;
}
document.querySelectorAll<HTMLElement>('[data-icone]').forEach((el) => el.style.setProperty('--icone', `url("${urlIcone(el.dataset.icone!)}")`));

// Modo capa (?capa): só a célula, sem interface, para gerar a imagem do índice.
const capa = new URLSearchParams(location.search).has('capa');
if (capa) document.documentElement.classList.add('capa');

const palco = criarPalco(document.getElementById('palco')!);
const animal = celulaAnimal();
const vegetal = celulaVegetal();
const celulas: Celula[] = [animal, vegetal];
for (const c of celulas) {
  palco.scene.add(c.grupo);
  for (const p of c.partes) palco.peca(p.objeto, p.id, parte(p.id).nome, p.ancora);
  c.cortar(true);
}

// ---------- Estado ----------
let modo: Modo = 'animal';
let corte = true;
let nomes = true;
const escondidas = new Set<string>();
const existe = (id: string, m: Modo = modo): boolean => m === 'as-duas' || parte(id).onde === 'ambas' || parte(id).onde === m;

// ---------- Lista de partes ----------
const lista = document.querySelector<HTMLUListElement>('.partes-lista')!;
const linhas = new Map<string, { li: HTMLLIElement; botao: HTMLButtonElement; olho: HTMLButtonElement; selo: HTMLSpanElement }>();
for (const p of PARTES) {
  const li = document.createElement('li');
  li.className = 'parte';
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'parte-botao';
  botao.setAttribute('aria-pressed', 'false');
  const amostra = document.createElement('span');
  amostra.className = 'parte-cor';
  amostra.style.background = p.cor;
  const nome = document.createElement('span');
  nome.className = 'parte-nome';
  nome.textContent = p.nome;
  const selo = document.createElement('span');
  selo.className = 'parte-selo';
  botao.append(amostra, nome, selo);
  botao.addEventListener('click', () => {
    palco.selecionar(palco.selecionada() === p.id ? null : p.id);
    if (telaPequena()) abrirLista(false);
  });
  const olho = document.createElement('button');
  olho.type = 'button';
  olho.className = 'parte-olho';
  olho.addEventListener('click', () => {
    if (escondidas.has(p.id)) escondidas.delete(p.id);
    else escondidas.add(p.id);
    atualizar();
  });
  li.append(botao, olho);
  lista.append(li);
  linhas.set(p.id, { li, botao, olho, selo });
}

// ---------- Ficha ----------
const ficha = document.querySelector<HTMLElement>('.ficha')!;
const fichaOnde = ficha.querySelector<HTMLElement>('.ficha-onde')!;
const fichaNome = ficha.querySelector('h2')!;
const fichaTexto = ficha.querySelector<HTMLElement>('.ficha-texto')!;
const isolar = ficha.querySelector<HTMLButtonElement>('.ficha-isolar')!;
let isolada = false;
ficha.querySelector('.ficha-fechar')!.addEventListener('click', () => palco.selecionar(null));
isolar.addEventListener('click', () => {
  isolada = !isolada;
  palco.isolar(isolada ? palco.selecionada() : null);
  isolar.setAttribute('aria-pressed', String(isolada));
  isolar.textContent = isolada ? 'Mostrar tudo' : 'Ver só esta parte';
});

palco.aoSelecionar((id) => {
  isolada = false;
  isolar.setAttribute('aria-pressed', 'false');
  isolar.textContent = 'Ver só esta parte';
  ficha.hidden = !id;
  for (const [pid, l] of linhas) l.botao.setAttribute('aria-pressed', String(pid === id));
  if (!id) return;
  const p = parte(id);
  // Se a parte estava escondida, aparece de novo ao ser escolhida.
  if (escondidas.delete(id)) atualizar();
  fichaOnde.textContent = ONDE_TEXTO[p.onde];
  fichaOnde.dataset.onde = p.onde;
  fichaNome.textContent = p.nome;
  fichaTexto.textContent = p.texto;
  ficha.style.setProperty('--cor-parte', p.cor);
});

// ---------- Troca de célula ----------
const trocas = [...document.querySelectorAll<HTMLButtonElement>('.troca [data-modo]')];
function mudarModo(m: Modo, suave = true): void {
  modo = m;
  animal.grupo.visible = m !== 'vegetal';
  vegetal.grupo.visible = m !== 'animal';
  animal.grupo.position.x = m === 'as-duas' ? -2.75 : 0;
  vegetal.grupo.position.x = m === 'as-duas' ? 2.95 : 0;
  // Lado a lado (ou numa tela pequena) ficam muitos botões: começa só com os pontos.
  nomes = m !== 'as-duas' && !telaPequena();
  trocas.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.modo === m)));
  const sel = palco.selecionada();
  if (sel && !existe(sel)) palco.selecionar(null);
  atualizar();
  enquadrar(suave);
}
trocas.forEach((b) => b.addEventListener('click', () => mudarModo(b.dataset.modo as Modo)));
// Setas do teclado andam entre as opções (padrão de grupo de rádio).
document.querySelector('.troca')!.addEventListener('keydown', (e) => {
  const k = (e as KeyboardEvent).key;
  if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
  const i = trocas.findIndex((b) => b.dataset.modo === modo);
  const prox = trocas[(i + (k === 'ArrowRight' ? 1 : trocas.length - 1)) % trocas.length];
  prox.focus();
  mudarModo(prox.dataset.modo as Modo);
});

function enquadrar(suave = true): void {
  const visiveis = celulas.filter((c) => c.grupo.visible).map((c) => c.grupo);
  // Olha um pouco de cima e de frente para o corte, longe o bastante para caber tudo.
  const alvoX = visiveis.length === 1 ? visiveis[0].position.x : 0.1;
  const emPe = palco.camera.aspect < 0.8;
  // A vegetal (com a parede) é mais larga que a animal.
  const extra = modo === 'vegetal' ? (emPe ? 1.5 : 0.4) : 0;
  const largura = (visiveis.length === 1 ? (emPe ? 4.7 : 5.6) : emPe ? 10.6 : 11.8) + extra;
  const { camera } = palco;
  const vfov = (camera.fov * Math.PI) / 180;
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  const dist = Math.max(4.6 / 2 / Math.tan(vfov / 2), largura / 2 / Math.tan(hfov / 2)) * (emPe ? 1.02 : visiveis.length === 1 ? 1.28 : 1.12) * (capa ? 1.08 : 1);
  const d = { x: 0.55, y: 0.42, z: 0.72 };
  void palco.controles.setLookAt(alvoX + dist * d.x, dist * d.y, dist * d.z, alvoX, -0.1, 0, suave && !movimentoReduzido());
}

// ---------- Ferramentas ----------
const ferramenta = (acao: string): HTMLButtonElement => document.querySelector(`.ferramenta[data-acao="${acao}"]`)!;
ferramenta('corte').addEventListener('click', () => {
  corte = !corte;
  celulas.forEach((c) => c.cortar(corte));
  atualizar();
});
ferramenta('nomes').addEventListener('click', () => {
  nomes = !nomes;
  atualizar();
});
ferramenta('recomecar').addEventListener('click', () => {
  palco.selecionar(null);
  palco.isolar(null);
  escondidas.clear();
  corte = true;
  celulas.forEach((c) => c.cortar(true));
  mudarModo(modo);
});

// Lista de partes no celular: gaveta que sobe de baixo.
const painel = document.querySelector<HTMLElement>('.partes')!;
function abrirLista(sim: boolean): void {
  painel.classList.toggle('aberta', sim);
  ferramenta('partes').setAttribute('aria-expanded', String(sim));
}
ferramenta('partes').addEventListener('click', () => abrirLista(!painel.classList.contains('aberta')));
document.querySelector('.partes-fechar')!.addEventListener('click', () => abrirLista(false));

function atualizar(): void {
  ferramenta('corte').setAttribute('aria-pressed', String(corte));
  ferramenta('nomes').setAttribute('aria-pressed', String(nomes));
  palco.mostrarRotulos(nomes);
  for (const p of PARTES) {
    const l = linhas.get(p.id)!;
    const tem = existe(p.id);
    const escondida = escondidas.has(p.id);
    palco.mostrarParte(p.id, !escondida);
    l.li.classList.toggle('ausente', !tem);
    l.li.classList.toggle('escondida', escondida);
    l.botao.disabled = !tem;
    l.olho.disabled = !tem;
    l.selo.textContent = !tem ? (p.onde === 'animal' ? 'Só na animal' : 'Só na vegetal') : modo === 'as-duas' && p.onde !== 'ambas' ? (p.onde === 'animal' ? 'Animal' : 'Vegetal') : '';
    const rotulo = escondida ? `Mostrar ${p.nome}` : `Esconder ${p.nome}`;
    l.olho.setAttribute('aria-label', rotulo);
    l.olho.title = rotulo;
    l.olho.replaceChildren(icone(escondida ? 'escondido' : 'visivel'));
  }
}

// ---------- Barra do topo ----------
function botaoIcone(nome: string, rotulo: string, acao: () => void): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'botao-icone';
  b.title = rotulo;
  b.setAttribute('aria-label', rotulo);
  b.append(icone(nome));
  b.addEventListener('click', acao);
  return b;
}
const tema = botaoIcone('lua', '', () => mudar({ tema: temaEscuro() ? 'claro' : 'escuro' }));
const cheia = botaoIcone('tela-cheia', 'Tela cheia', () => {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.();
});
document.querySelector('.barra-acoes')!.append(tema, cheia);
palco.aoMudarTema((t) => {
  const escuro = t === 'escuro';
  tema.replaceChildren(icone(escuro ? 'sol' : 'lua'));
  const r = escuro ? 'Usar tema claro' : 'Usar tema escuro';
  tema.title = r;
  tema.setAttribute('aria-label', r);
  celulas.forEach((c) => c.tema(escuro));
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    palco.selecionar(null);
    abrirLista(false);
  }
});

palco.aoQuadro((dt, t) => {
  const mover = !movimentoReduzido() && !capa;
  for (const c of celulas) if (c.grupo.visible) c.animar(dt, t, mover);
});

mudarModo('animal', false);

dicaQueSome(document.getElementById('palco')!);
