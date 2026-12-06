/**
 * As duas células em 3D, feitas em código (sem arquivos de modelo):
 * - animal: forma arredondada e irregular, com centríolos e lisossomos;
 * - vegetal: forma de caixa, parede celular, cloroplastos e vacúolo central.
 * O corte tira um quarto da célula (como nos livros) para mostrar o lado de
 * dentro; as organelas que ficam nesse quarto aparecem cortadas ao meio.
 * Fora de escala e com cores ilustrativas.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { parte } from './partes';

export type Tipo = 'animal' | 'vegetal';

export interface PartePronta {
  id: string;
  objeto: THREE.Object3D;
  /** Onde o botão da parte fica, no espaço do objeto. */
  ancora: THREE.Vector3;
}

export interface Celula {
  tipo: Tipo;
  grupo: THREE.Group;
  partes: PartePronta[];
  cortar(sim: boolean): void;
  animar(dt: number, t: number, mover: boolean): void;
  tema(escuro: boolean): void;
}

// ---------- Ajudas ----------

/** Números "aleatórios" que se repetem sempre iguais (a célula não muda a cada visita). */
function sorteio(semente: number): () => number {
  let s = semente >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function material(cor: string, extra: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: cor, roughness: 0.55, metalness: 0, side: THREE.DoubleSide, ...extra });
}

const cor = (id: string): string => parte(id).cor;

/** Esfera com a superfície levemente ondulada (membranas não são lisas). */
function bolha(raio: number, amplitude: number, semente: number, seg = 96): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(raio, seg, Math.round(seg * 0.66));
  const r = sorteio(semente);
  const ondas = Array.from({ length: 5 }, () => ({
    d: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
    f: 1.5 + r() * 2.5,
    fase: r() * Math.PI * 2,
  }));
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    let desloc = 0;
    for (const o of ondas) desloc += Math.sin(n.dot(o.d) * o.f * Math.PI + o.fase);
    v.addScaledVector(n, (desloc / ondas.length) * amplitude);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** Pontos sobre uma esfera, em volta de uma direção. */
function direcao(r: () => number): THREE.Vector3 {
  const u = r() * 2 - 1;
  const a = r() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  return new THREE.Vector3(s * Math.cos(a), u, s * Math.sin(a));
}

/** Várias cópias da mesma forma numa malha só (ribossomos, poros). */
function instancias(geo: THREE.BufferGeometry, mat: THREE.Material, matrizes: THREE.Matrix4[]): THREE.InstancedMesh {
  const m = new THREE.InstancedMesh(geo, mat, matrizes.length);
  matrizes.forEach((mx, i) => m.setMatrixAt(i, mx));
  m.instanceMatrix.needsUpdate = true;
  m.computeBoundingSphere();
  return m;
}

// ---------- Organelas ----------

function nucleo(raio: number, semente: number): { grupo: THREE.Group; envoltorio: THREE.Group; nucleolo: THREE.Mesh } {
  const grupo = new THREE.Group();
  const envoltorio = new THREE.Group();
  const matEnv = material(cor('nucleo'), { roughness: 0.6 });
  envoltorio.add(new THREE.Mesh(bolha(raio, raio * 0.025, semente, 64), matEnv));
  // Poros do envoltório nuclear.
  const r = sorteio(semente + 1);
  const mx: THREE.Matrix4[] = [];
  const q = new THREE.Quaternion();
  for (let i = 0; i < 70; i++) {
    const d = direcao(r);
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
    mx.push(new THREE.Matrix4().compose(d.multiplyScalar(raio * 1.005), q, new THREE.Vector3(1, 1, 1)));
  }
  const poros = instancias(new THREE.TorusGeometry(raio * 0.045, raio * 0.014, 6, 14), material('#5c45a8'), mx);
  envoltorio.add(poros);
  // Cromatina: fios soltos dentro do núcleo.
  const matCromatina = material('#b7a3ec', { roughness: 0.8 });
  for (let i = 0; i < 7; i++) {
    const pts = Array.from({ length: 6 }, () => direcao(r).multiplyScalar(raio * (0.3 + r() * 0.55)));
    const tubo = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, raio * 0.018, 6), matCromatina);
    envoltorio.add(tubo);
  }
  const nucleolo = new THREE.Mesh(bolha(raio * 0.36, raio * 0.03, semente + 2, 40), material(cor('nucleolo'), { roughness: 0.75 }));
  nucleolo.position.set(-raio * 0.18, raio * 0.08, -raio * 0.18);
  grupo.add(envoltorio, nucleolo);
  return { grupo, envoltorio, nucleolo };
}

/** Retículo rugoso: lâminas curvas em volta do núcleo, com ribossomos grudados. */
function reticuloRugoso(raioNucleo: number, semente: number, camadas: number, inicio: number, abertura: number): THREE.Group {
  const g = new THREE.Group();
  const mat = material(cor('re-rugoso'), { roughness: 0.5 });
  const matRib = material(cor('ribossomos'), { roughness: 0.7 });
  const r = sorteio(semente);
  const mx: THREE.Matrix4[] = [];
  for (let k = 0; k < camadas; k++) {
    const raio = raioNucleo * (1.22 + k * 0.16);
    const geo = new THREE.SphereGeometry(raio, 64, 32, inicio + k * 0.12, abertura - k * 0.2, 0.55 + k * 0.08, 2.0 - k * 0.15);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const fi = Math.atan2(v.z, v.x);
      v.multiplyScalar(1 + 0.035 * Math.sin(fi * 7 + k) * Math.cos(v.y * 5));
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, mat));
    // Ribossomos presos às duas faces da lâmina.
    for (let i = 0; i < 90; i++) {
      const u = r();
      const w = r();
      const fi = inicio + k * 0.12 + u * (abertura - k * 0.2);
      const te = 0.55 + k * 0.08 + w * (2.0 - k * 0.15);
      const d = new THREE.Vector3(-Math.cos(fi) * Math.sin(te), Math.cos(te), Math.sin(fi) * Math.sin(te));
      const lado = r() < 0.5 ? 1.03 : 0.97;
      mx.push(new THREE.Matrix4().makeTranslation(d.multiplyScalar(raio * lado * (1 + 0.035 * Math.sin(fi * 7 + k)))));
    }
  }
  g.add(instancias(new THREE.SphereGeometry(raioNucleo * 0.03, 6, 5), matRib, mx));
  return g;
}

/** Retículo liso: tubos que se ramificam. */
function reticuloLiso(centro: THREE.Vector3, tamanho: number, semente: number): THREE.Group {
  const g = new THREE.Group();
  const mat = material(cor('re-liso'), { roughness: 0.45 });
  const r = sorteio(semente);
  for (let i = 0; i < 7; i++) {
    let p = centro.clone().add(direcao(r).multiplyScalar(tamanho * 0.3));
    const pts = [p.clone()];
    for (let j = 0; j < 5; j++) {
      p = p.clone().add(direcao(r).multiplyScalar(tamanho * 0.28));
      pts.push(p);
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, tamanho * 0.045, 8), mat));
  }
  return g;
}

/** Complexo golgiense: bolsas curvas empilhadas, com vesículas que saem dele. */
function golgi(escala: number): { grupo: THREE.Group; vesiculas: THREE.Mesh[] } {
  const grupo = new THREE.Group();
  const mat = material(cor('golgi'), { roughness: 0.45 });
  for (let i = 0; i < 5; i++) {
    const raio = 0.9 - i * 0.04;
    const ab = 0.5 - i * 0.03;
    const cisterna = new THREE.Group();
    cisterna.add(new THREE.Mesh(new THREE.SphereGeometry(raio, 48, 10, 0, Math.PI * 2, 0, ab), mat));
    const borda = new THREE.Mesh(new THREE.TorusGeometry(raio * Math.sin(ab), 0.032, 8, 48), mat);
    borda.rotation.x = Math.PI / 2;
    borda.position.y = raio * Math.cos(ab);
    cisterna.add(borda);
    cisterna.position.y = -i * 0.085 - raio * Math.cos(ab);
    cisterna.scale.set(1, 1, 0.55);
    grupo.add(cisterna);
  }
  const vesiculas: THREE.Mesh[] = [];
  const geoV = new THREE.SphereGeometry(0.055, 14, 10);
  for (let i = 0; i < 8; i++) {
    const v = new THREE.Mesh(geoV, mat);
    v.userData.fase = i / 8;
    vesiculas.push(v);
    grupo.add(v);
  }
  grupo.scale.setScalar(escala);
  return { grupo, vesiculas };
}

/** Mitocôndria: membrana externa e as cristas (dobras da membrana interna). */
function mitocondria(mat: THREE.Material, matCristas: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.44, 8, 20), mat));
  for (let i = 0; i < 6; i++) {
    const crista = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.025, 0.2), matCristas);
    crista.position.set(i % 2 ? 0.035 : -0.035, -0.26 + i * 0.105, 0);
    g.add(crista);
  }
  return g;
}

/** Cloroplasto: envoltório e as pilhas de tilacoides (grana) dentro. */
function cloroplasto(mat: THREE.Material, matGrana: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const casca = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), mat);
  casca.scale.set(0.36, 0.14, 0.22);
  g.add(casca);
  const geo = new THREE.CylinderGeometry(0.05, 0.05, 0.014, 14);
  for (let i = 0; i < 5; i++) {
    const x = -0.22 + i * 0.11;
    for (let j = 0; j < 5; j++) {
      const disco = new THREE.Mesh(geo, matGrana);
      disco.position.set(x, -0.05 + j * 0.022, (i % 2 ? 0.05 : -0.05));
      g.add(disco);
    }
  }
  return g;
}

/** Centríolo: 9 trios de tubinhos em círculo. */
function centriolo(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    for (let j = 0; j < 3; j++) {
      const t = new THREE.Mesh(geo, mat);
      const raio = 0.07 + j * 0.022;
      const aj = a + j * 0.16;
      t.position.set(Math.cos(aj) * raio, 0, Math.sin(aj) * raio);
      g.add(t);
    }
  }
  return g;
}

// ---------- Corte ----------

/** Dois planos que, juntos, tiram o quarto da frente (x > centro e z > centro). */
function planosDoCorte(): THREE.Plane[] {
  return [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
}

function aplicarCorte(objetos: THREE.Object3D[], planos: THREE.Plane[] | null): void {
  const vistos = new Set<THREE.Material>();
  for (const o of objetos) {
    o.traverse((x) => {
      const m = (x as THREE.Mesh).material as THREE.Material | undefined;
      if (!m || vistos.has(m)) return;
      vistos.add(m);
      m.clippingPlanes = planos;
      m.clipIntersection = true;
      m.needsUpdate = true;
    });
  }
}

function atualizarPlanos(planos: THREE.Plane[], centro: THREE.Vector3): void {
  planos[0].constant = centro.x;
  planos[1].constant = centro.z;
}

// ---------- Célula animal ----------

export function celulaAnimal(): Celula {
  const grupo = new THREE.Group();
  const partes: PartePronta[] = [];
  const add = (id: string, objeto: THREE.Object3D, ancora: THREE.Vector3): void => {
    grupo.add(objeto);
    partes.push({ id, objeto, ancora });
  };
  const r = sorteio(7);

  // Membrana: casca de fora e o lado de dentro, no tom do citoplasma.
  const membrana = new THREE.Group();
  const geoMembrana = bolha(2.3, 0.09, 11);
  const matFora = material(cor('membrana'), { side: THREE.FrontSide, roughness: 0.45 });
  const matDentro = material('#f5e4d8', { side: THREE.BackSide, roughness: 0.9 });
  membrana.add(new THREE.Mesh(geoMembrana, matFora));
  const dentro = new THREE.Mesh(geoMembrana, matDentro);
  dentro.scale.setScalar(0.975);
  membrana.add(dentro);
  membrana.scale.set(1, 0.8, 0.94);
  add('membrana', membrana, new THREE.Vector3(-1.5, 1.35, 0.9));

  const n = nucleo(0.78, 21);
  n.grupo.position.set(-0.2, 0.1, -0.15);
  grupo.add(n.grupo);
  partes.push({ id: 'nucleo', objeto: n.envoltorio, ancora: new THREE.Vector3(-0.42, 0.6, 0.48) });
  partes.push({ id: 'nucleolo', objeto: n.nucleolo, ancora: new THREE.Vector3(0, 0, 0) });

  const rer = reticuloRugoso(0.78, 31, 3, Math.PI * 0.55, Math.PI * 1.05);
  rer.position.copy(n.grupo.position);
  add('re-rugoso', rer, new THREE.Vector3(0.17, -0.4, -1.1));

  const rel = reticuloLiso(new THREE.Vector3(0.0, -0.85, -1.15), 1.1, 41);
  add('re-liso', rel, new THREE.Vector3(0.1, -0.95, -1.2));

  const go = golgi(0.62);
  go.grupo.position.set(1.15, 0.55, -0.6);
  go.grupo.rotation.set(0.3, 0.6, -0.9);
  add('golgi', go.grupo, new THREE.Vector3(0, 0, 0));

  const matMito = material(cor('mitocondria'), { roughness: 0.5 });
  const matCristas = material('#f2a07c');
  const mitos = new THREE.Group();
  const lugaresMito: [number, number, number][] = [
    [0.08, -0.5, 0.75], [-1.45, -0.35, -0.35], [1.3, -0.3, -0.22], [-0.8, -0.65, 0.9], [0.9, 0.95, -0.35], [-1.2, 0.55, -0.9],
  ];
  for (const [x, y, z] of lugaresMito) {
    const m = mitocondria(matMito, matCristas);
    m.position.set(x, y, z);
    m.rotation.set(r() * 3, r() * 3, r() * 3);
    mitos.add(m);
  }
  add('mitocondria', mitos, new THREE.Vector3(-0.06, -0.5, 0.75));

  const matLiso = material(cor('lisossomo'), { roughness: 0.4 });
  const liso = new THREE.Group();
  const lugaresLiso: [number, number, number][] = [[-1.55, -0.85, 0.2], [0.75, -0.95, -0.4], [1.45, 0.25, -0.9], [-0.4, 1.05, -0.95], [1.5, -0.6, -0.3]];
  for (const [x, y, z] of lugaresLiso) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.12 + r() * 0.05, 24, 16), matLiso);
    s.position.set(x, y, z);
    liso.add(s);
  }
  add('lisossomo', liso, new THREE.Vector3(-1.55, -0.85, 0.2));

  const matCent = material(cor('centriolos'), { roughness: 0.4 });
  const cent = new THREE.Group();
  const c1 = centriolo(matCent);
  const c2 = centriolo(matCent);
  c2.rotation.z = Math.PI / 2;
  c2.position.set(0.22, 0.05, 0);
  cent.add(c1, c2);
  cent.scale.setScalar(1.5);
  cent.position.set(0.55, 0.85, -0.55);
  add('centriolos', cent, new THREE.Vector3(0.1, 0, 0));

  // Ribossomos soltos no citoplasma.
  const mx: THREE.Matrix4[] = [];
  const centroNucleo = n.grupo.position;
  while (mx.length < 240) {
    const p = new THREE.Vector3((r() * 2 - 1) * 2.0, (r() * 2 - 1) * 1.55, (r() * 2 - 1) * 1.9);
    const dentroDaCelula = (p.x / 2.05) ** 2 + (p.y / 1.6) ** 2 + (p.z / 1.95) ** 2 < 1;
    if (!dentroDaCelula || p.distanceTo(centroNucleo) < 1.15) continue;
    mx.push(new THREE.Matrix4().makeTranslation(p));
  }
  const ribs = instancias(new THREE.SphereGeometry(0.022, 8, 6), material(cor('ribossomos'), { roughness: 0.7 }), mx);
  add('ribossomos', ribs, new THREE.Vector3().setFromMatrixPosition(mx.find((m) => { const v = new THREE.Vector3().setFromMatrixPosition(m); return v.x > 1.1 && v.z < -0.3 && v.y < 0; })!));

  return montar('animal', grupo, partes, [membrana, n.envoltorio, rer, rel, go.grupo, mitos, liso, cent, ribs], n.envoltorio, (_dt, t, mover) => {
    vesiculasDoGolgi(go.vesiculas, t, mover);
  }, (escuro) => matDentro.color.set(escuro ? '#c9b4a6' : '#f5e4d8'));
}

// ---------- Célula vegetal ----------

export function celulaVegetal(): Celula {
  const grupo = new THREE.Group();
  const partes: PartePronta[] = [];
  const add = (id: string, objeto: THREE.Object3D, ancora: THREE.Vector3): void => {
    grupo.add(objeto);
    partes.push({ id, objeto, ancora });
  };
  const r = sorteio(9);

  const parede = new THREE.Group();
  const matParede = material(cor('parede'), { side: THREE.FrontSide, roughness: 0.8 });
  const matParedeDentro = material('#9fb373', { side: THREE.BackSide, roughness: 0.85 });
  parede.add(new THREE.Mesh(new RoundedBoxGeometry(4.8, 3.4, 3.2, 6, 0.35), matParede));
  parede.add(new THREE.Mesh(new RoundedBoxGeometry(4.6, 3.2, 3.0, 6, 0.3), matParedeDentro));
  add('parede', parede, new THREE.Vector3(-1.6, 1.7, 1.0));

  const membrana = new THREE.Group();
  const matMemb = material(cor('membrana'), { side: THREE.FrontSide, roughness: 0.45 });
  const matDentro = material('#f3ead2', { side: THREE.BackSide, roughness: 0.9 });
  membrana.add(new THREE.Mesh(new RoundedBoxGeometry(4.56, 3.16, 2.96, 6, 0.3), matMemb));
  membrana.add(new THREE.Mesh(new RoundedBoxGeometry(4.5, 3.1, 2.9, 6, 0.28), matDentro));
  add('membrana', membrana, new THREE.Vector3(0.6, 1.55, -1.1));

  const vac = new THREE.Mesh(
    new RoundedBoxGeometry(3.2, 2.0, 1.85, 6, 0.55),
    material(cor('vacuolo'), { transparent: true, opacity: 0.4, depthWrite: false, roughness: 0.15 }),
  );
  vac.position.set(-0.35, 0.02, 0.0);
  vac.renderOrder = 2;
  add('vacuolo', vac, new THREE.Vector3(0.5, 0.55, -0.4));

  const n = nucleo(0.5, 23);
  n.grupo.position.set(1.68, 0.05, -0.4);
  grupo.add(n.grupo);
  partes.push({ id: 'nucleo', objeto: n.envoltorio, ancora: new THREE.Vector3(-0.05, 0.42, -0.25) });
  partes.push({ id: 'nucleolo', objeto: n.nucleolo, ancora: new THREE.Vector3(0, 0, 0) });

  const rer = reticuloRugoso(0.5, 33, 2, Math.PI * 1.25, Math.PI * 0.6);
  rer.position.copy(n.grupo.position);
  add('re-rugoso', rer, new THREE.Vector3(0.05, -0.35, -0.62));

  const rel = reticuloLiso(new THREE.Vector3(1.55, -1.05, -0.85), 0.7, 43);
  add('re-liso', rel, new THREE.Vector3(1.55, -1.1, -0.9));

  const go = golgi(0.42);
  go.grupo.position.set(1.45, 1.1, -0.85);
  go.grupo.rotation.set(0.2, 0.4, 0.3);
  add('golgi', go.grupo, new THREE.Vector3(0, 0, 0));

  const matMito = material(cor('mitocondria'), { roughness: 0.5 });
  const matCristas = material('#f2a07c');
  const mitos = new THREE.Group();
  for (const [x, y, z, rx] of [[0.9, -1.28, -0.3, 1.57], [-1.0, -1.28, -0.8, 1.57], [-2.05, 0.6, -0.6, 0.1]] as const) {
    const m = mitocondria(matMito, matCristas);
    m.position.set(x, y, z);
    m.rotation.set(rx, r() * 3, 1.57);
    m.scale.setScalar(0.85);
    mitos.add(m);
  }
  add('mitocondria', mitos, new THREE.Vector3(0.9, -1.28, -0.3));

  // Cloroplastos: andam devagar em volta do vacúolo (ciclose), por cima e por baixo.
  const matClor = material(cor('cloroplasto'), { roughness: 0.5 });
  const matGrana = material('#1f6420', { roughness: 0.6 });
  const clor = new THREE.Group();
  const caminhos: { obj: THREE.Group; y: number; u: number }[] = [];
  for (const y of [1.3, -1.3]) {
    for (let i = 0; i < 7; i++) {
      const c = cloroplasto(matClor, matGrana);
      clor.add(c);
      caminhos.push({ obj: c, y, u: i / 7 + (y > 0 ? 0 : 0.07) });
    }
  }
  // E alguns parados nas paredes da frente e de trás.
  for (const [x, y, z] of [[-0.6, 0.55, -1.2], [0.6, -0.35, -1.2], [0.45, 0.45, 1.2], [-1.4, -0.45, -1.2]] as const) {
    const c = cloroplasto(matClor, matGrana);
    c.position.set(x, y, z);
    c.rotation.x = Math.PI / 2;
    c.rotation.y = r() * 3;
    clor.add(c);
  }
  add('cloroplasto', clor, new THREE.Vector3(-0.6, 0.55, -1.2));

  const mx: THREE.Matrix4[] = [];
  while (mx.length < 160) {
    const p = new THREE.Vector3((r() * 2 - 1) * 2.15, (r() * 2 - 1) * 1.45, (r() * 2 - 1) * 1.35);
    const noVacuolo = Math.abs(p.x + 0.35) < 1.68 && Math.abs(p.y) < 1.08 && Math.abs(p.z) < 1.0;
    if (noVacuolo || p.distanceTo(n.grupo.position) < 0.75) continue;
    mx.push(new THREE.Matrix4().makeTranslation(p));
  }
  const ribs = instancias(new THREE.SphereGeometry(0.028, 8, 6), material(cor('ribossomos'), { roughness: 0.7 }), mx);
  add('ribossomos', ribs, new THREE.Vector3().setFromMatrixPosition(mx.find((m) => new THREE.Vector3().setFromMatrixPosition(m).z < -1)!));

  // Caminho dos cloroplastos: um retângulo arredondado em volta do vacúolo.
  const caminho = (u: number, y: number, alvo: THREE.Object3D): void => {
    const cx = -0.3, cz = 0, ax = 1.7, az = 1.08;
    const a = u * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    // Superelipse: anda reto nos lados e faz curva nos cantos.
    const x = cx + ax * Math.sign(c) * Math.abs(c) ** 0.35;
    const z = cz + az * Math.sign(s) * Math.abs(s) ** 0.35;
    alvo.position.set(x, y, z);
    alvo.rotation.set(0, -a, 0);
  };
  caminhos.forEach((c) => caminho(c.u, c.y, c.obj));

  return montar('vegetal', grupo, partes, [parede, membrana, vac, n.envoltorio, rer, rel, go.grupo, mitos, clor, ribs], n.envoltorio, (dt, t, mover) => {
    vesiculasDoGolgi(go.vesiculas, t, mover);
    if (!mover) return;
    for (const c of caminhos) {
      c.u = (c.u + dt * 0.012 * (c.y > 0 ? 1 : -1) + 1) % 1;
      caminho(c.u, c.y, c.obj);
    }
  }, (escuro) => matDentro.color.set(escuro ? '#c4bba3' : '#f3ead2'));
}

/** Vesículas saem da borda do complexo golgiense e se afastam até sumir. */
function vesiculasDoGolgi(vesiculas: THREE.Mesh[], t: number, mover: boolean): void {
  vesiculas.forEach((v, i) => {
    const fase = mover ? (t * 0.18 + v.userData.fase) % 1 : v.userData.fase;
    const a = (i / vesiculas.length) * Math.PI * 2;
    const dist = 0.45 + fase * 0.75;
    v.position.set(Math.cos(a) * dist, -0.25 - fase * 0.2, Math.sin(a) * dist * 0.55);
    v.scale.setScalar(fase < 0.85 ? 1 : (1 - fase) / 0.15);
  });
}

function montar(
  tipo: Tipo,
  grupo: THREE.Group,
  partes: PartePronta[],
  cortaveis: THREE.Object3D[],
  envoltorioNucleo: THREE.Object3D,
  animar: (dt: number, t: number, mover: boolean) => void,
  tema: (escuro: boolean) => void,
): Celula {
  const planosCelula = planosDoCorte();
  const planosNucleo = planosDoCorte();
  const outros = cortaveis.filter((o) => o !== envoltorioNucleo);
  let cortada = true;
  const centro = new THREE.Vector3();
  const cortar = (sim: boolean): void => {
    cortada = sim;
    aplicarCorte(outros, sim ? planosCelula : null);
    aplicarCorte([envoltorioNucleo], sim ? planosNucleo : null);
  };
  return {
    tipo,
    grupo,
    partes,
    cortar,
    animar: (dt, t, mover) => {
      if (cortada) {
        grupo.getWorldPosition(centro);
        atualizarPlanos(planosCelula, centro);
        envoltorioNucleo.getWorldPosition(centro);
        atualizarPlanos(planosNucleo, centro);
      }
      animar(dt, t, mover);
    },
    tema,
  };
}
