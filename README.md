# Ciências 3D

Biologia, corpo humano, Terra e Universo, Física e Química em cenas 3D que o aluno gira, abre em corte e anima.

Projetos 3D interativos para professores e alunos, do 1º ano do fundamental ao 3º do médio. Cada projeto tem três modos: **Explorar**, **Aula guiada** e **Quiz**.

## Endereços

- `/`: página inicial, com todas as submatérias e projetos
- `/<submatéria>/`: os projetos de uma submatéria
- `/<submatéria>/<projeto>/`: o projeto 3D

- `/celula-e-microscopia/` · **Célula e microscopia** (6): `celula-animal-e-vegetal`, `membrana-plasmatica`, `divisao-celular`, `do-dna-a-proteina`, `bacteria-virus-fungo-protozoario`, `microscopio-virtual`
- `/corpo-humano/` · **Corpo humano** (9): `corpo-humano-sistemas`, `coracao`, `viagem-do-alimento`, `pulmao-e-hematose`, `neuronio-e-sinapse`, `olho-e-ouvido`, `sistema-imunologico`, `desenvolvimento-embrionario`, `dentes-e-higiene-bucal`
- `/seres-vivos-e-ambiente/` · **Seres vivos e ambiente** (8): `planta-por-dentro`, `ciclos-de-vida`, `cadeia-e-teia-alimentar`, `biomas-brasileiros`, `classificacao-dos-seres-vivos`, `evolucao`, `genetica`, `ciclos-biogeoquimicos`
- `/terra-e-universo/` · **Terra e Universo** (5): `sistema-solar`, `fases-da-lua-e-eclipses`, `estacoes-do-ano`, `dia-noite-e-sombra`, `ciclo-de-vida-das-estrelas`
- `/fisica/` · **Física** (12): `movimento`, `leis-de-newton`, `energia-montanha-russa`, `maquinas-simples`, `ondas-e-som`, `optica`, `circuitos-eletricos`, `magnetismo`, `usinas-de-energia`, `termodinamica`, `gravitacao`, `pressao-e-empuxo`
- `/quimica/` · **Química** (8): `estados-da-materia`, `modelos-atomicos`, `tabela-periodica`, `ligacoes-quimicas-e-geometria-molecular`, `reacoes-quimicas`, `laboratorio-virtual`, `quimica-organica`, `eletroquimica`

## Comandos

```powershell
npm install      # primeira vez
npm run dev      # servidor local com recarga automática
npm run build    # checa os tipos e gera a versão final em dist/
npm run preview  # abre a versão final localmente (com modo offline)
```

## Estrutura

```
index.html, inicio/      página inicial e páginas de submatéria (catálogo em inicio/catalogo.ts)
nucleo/                  base compartilhada dos projetos (igual nos sites de Ciências, Geografia, História e Matemática)
  app.ts                 criarSite(): interface e modos Explorar / Aula guiada / Quiz
  cena.ts                cena 3D, câmera, luz, contorno de seleção, qualidade automática
  pecas.ts               peças clicáveis, rótulos, camadas e corte
  linha-do-tempo.ts      barra para animações GSAP
  quiz.ts                quiz (clique na peça, múltipla escolha, ordenar)
  tipos.ts               formato do conteudo.json
  icones/                ícones Puffy Filled (Icons8)
  demo/                  página de teste do núcleo (não aparece na página inicial)
<submatéria>/<projeto>/  index.html, main.ts, conteudo.json, modelos/
```

## Como criar um projeto

1. Na pasta do projeto, crie `index.html`, `main.ts` e `conteudo.json`, usando `nucleo/demo/` como modelo.
2. Todo texto que o aluno lê vai no `conteudo.json`: peças, camadas, passos da aula, quiz, códigos da BNCC e créditos. Confira cada informação em fontes confiáveis antes de publicar.
3. No `main.ts`, monte a cena 3D e registre as peças com `ctx.peca('id', objeto)`.
4. A página inicial marca o projeto como "Disponível" sozinha.

## Créditos

Ícones Puffy Filled por [Icons8](https://icons8.com). 3D com Three.js (MIT), animações com GSAP, câmera com camera-controls (MIT), efeitos com postprocessing (Zlib). Fontes Lexend e Fraunces (SIL OFL).
