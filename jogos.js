const terrain = [".......", ".##.#..", ".......", "..#.#..", "......."];
const stations = [
  { id: "states", x: 5, y: 0, icon: "🧊", title: "Estados físicos" },
  { id: "properties", x: 0, y: 4, icon: "🧪", title: "Propriedades da matéria" },
  { id: "molecules", x: 6, y: 4, icon: "⚛️", title: "Oficina de moléculas" },
  { id: "mixtures", x: 3, y: 2, icon: "🥤", title: "Bancada de misturas" },
  { id: "heat", x: 0, y: 2, icon: "🌡️", title: "Calor e densidade" },
  { id: "separation", x: 3, y: 4, icon: "🧲", title: "Central de separação" },
  { id: "reactions", x: 6, y: 2, icon: "🔍", title: "Detetive das reações" }
];
const challenges = {
  heat: [
    ["A estação recebeu um bloco de 20 g e 40 cm³. O que acontece na água?", ["Afunda, pois tem 2 g/cm³", "Flutua, pois tem 0,5 g/cm³", "Afunda, pois tem 60 g/cm³"], 1, "Divida 20 por 40. A densidade é menor que a da água."],
    ["O gelo derreteu e resfriou o recipiente. O que aconteceu na fusão?", ["O gelo absorveu calor", "O gelo liberou calor", "O gelo virou outra substância"], 0, "Na fusão, a água no estado sólido absorve calor."],
    ["O vapor encontrou uma tampa fria e formou gotas. Qual processo ocorreu?", ["Fusão", "Ebulição", "Condensação"], 2, "O vapor liberou calor e passou ao estado líquido."]
  ],
  separation: [
    ["Sua carga tem areia, sal e pequenos fragmentos de ferro. Qual ferramenta retira primeiro o ferro?", ["Filtro de papel", "Ímã", "Condensador"], 1, "O ferro é atraído pelo ímã. A areia e o sal ficam na bancada."],
    ["Agora só restaram areia e sal. Como dissolver apenas o sal?", ["Adicionar água", "Ventilar a bancada", "Deixar a mistura seca em repouso"], 0, "O sal se dissolve na água, enquanto a areia permanece sólida."],
    ["A mistura agora tem areia em suspensão na água salgada. Como recuperar a areia?", ["Catação", "Separação magnética", "Filtração"], 2, "O filtro retém a areia. A água com sal dissolvido passa."],
    ["O objetivo final é entregar cristais de sal. O que fazer com a água salgada?", ["Passar por uma peneira", "Evaporar a água para cristalizar o sal", "Resfriar o vapor para recolher água"], 1, "Na evaporação, a água sai da solução. À medida que ela se concentra, podem se formar cristais de sal."]
  ],
  states: [
    ["Em qual estado está um cubo de gelo?", ["Sólido", "Líquido", "Gasoso"], 0, "O gelo conserva sua forma."],
    ["E o suco servido em um copo?", ["Sólido", "Gasoso", "Líquido"], 2, "O suco toma a forma do copo."],
    ["E o ar que enche um balão?", ["Líquido", "Gasoso", "Sólido"], 1, "O ar se espalha pelo espaço dentro do balão."],
    ["Qual deles transporta energia e ilumina a sala?", ["Ar", "Luz", "Água"], 1, "A luz transporta energia. Ar e água são matéria."]
  ],
  mixtures: [
    ["O balão contém apenas hélio (He). Como você classifica o conteúdo?", ["Substância simples", "Mistura homogênea", "Substância composta"], 0, "O hélio contém somente um elemento químico."],
    ["O açúcar dissolveu completamente em água. Quantas fases há?", ["Duas", "Uma", "Três"], 1, "O açúcar está distribuído pela água e o sistema tem uma única fase."],
    ["Você observa areia no fundo, água no meio e óleo por cima. Quantas fases aparecem?", ["Uma", "Duas", "Três"], 2, "Cada camada é uma fase distinta."],
    ["Na água açucarada, quem é o solvente?", ["A água", "O açúcar", "O ar"], 0, "A água é o meio em que o açúcar se dissolve."]
  ],
  reactions: [
    ["Gotas de orvalho se formam na grama. Qual mudança ocorreu?", ["Fusão", "Condensação", "Combustão"], 1, "O vapor de água passa ao estado líquido."],
    ["Uma fruta apodrece. Como classificar o processo?", ["Físico", "Apenas uma mudança de estado", "Químico"], 2, "A decomposição envolve a formação de novas substâncias."],
    ["Em 2H₂ + O₂ → 2H₂O, qual é a substância formada?", ["Água", "Hidrogênio", "Oxigênio"], 0, "A água aparece do lado dos produtos, depois da seta."],
    ["Surgiram bolhas quando a água ferveu. O que elas indicam nesse caso?", ["Formação de gás carbônico", "Mudança física", "Formação de sal"], 1, "As bolhas são vapor da própria água."]
  ],
  properties: [
    ["Um objeto mergulha e desloca a água. O que isso demonstra?", ["Elasticidade", "Impenetrabilidade", "Divisibilidade"], 1, "O objeto passa a ocupar parte do espaço da água."],
    ["Uma mola recupera a forma ao ser solta. Que propriedade aparece?", ["Elasticidade", "Massa", "Volume"], 0, "Dentro do seu limite elástico, a mola recupera a forma."],
    ["O ar passa a ocupar menos espaço sob pressão. Que propriedade aparece?", ["Divisibilidade", "Elasticidade", "Compressibilidade"], 2, "A compressão reduz o volume ocupado pelo ar."],
    ["Qual propriedade você observa ao repartir um papel em pedaços?", ["Compressibilidade", "Divisibilidade", "Impenetrabilidade"], 1, "A divisibilidade permite separar a matéria em partes menores."]
  ]
};
const molecules = [
  ["Água (H₂O)", { H: 2, O: 1 }],
  ["Dióxido de carbono (CO₂)", { C: 1, O: 2 }],
  ["Amônia (NH₃)", { N: 1, H: 3 }]
];
const atoms = ["H", "O", "C", "N"];
const directions = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
const keyDirections = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
const map = document.querySelector("#map");
const mission = document.querySelector("#mission");
const progress = document.querySelector("#progress");
// Keep the original storage key so completed missions remain available after the update.
const progressKey = "estacao-ciencias-cap8-missoes";
const completed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");
  if (Array.isArray(saved)) stations.filter(({ id }) => saved.includes(id)).forEach(({ id }) => completed.add(id));
} catch {}

let x = 0;
let y = 0;
let active;
let round = 0;
let selectedAtoms = [];

function node(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function button(text, action) {
  const element = node("button", text);
  element.type = "button";
  element.onclick = action;
  return element;
}

function renderMap() {
  map.replaceChildren();
  terrain.forEach((row, rowY) => [...row].forEach((cell, columnX) => {
    const station = stations.find(item => item.x === columnX && item.y === rowY);
    const player = x === columnX && y === rowY;
    const tile = node("span", player ? "🧑‍🔬" : station?.icon ?? "");
    tile.className = "tile";
    if (cell === "#") tile.classList.add("wall");
    if (station) tile.classList.add(completed.has(station.id) ? "done" : "station");
    if (player) tile.classList.add("player");
    map.append(tile);
  }));
  progress.textContent = `${completed.size} de ${stations.length} missões concluídas`;
}

function move(direction) {
  if (active) return;
  const [dx, dy] = directions[direction];
  const nextCell = terrain[y + dy]?.[x + dx];
  if (nextCell !== ".") return;
  x += dx;
  y += dy;
  renderMap();
  const station = stations.find(item => item.x === x && item.y === y);
  if (station) start(station);
}

function start(station) {
  active = station;
  x = station.x;
  y = station.y;
  round = 0;
  selectedAtoms = [];
  renderMap();
  renderMission();
}

function renderMission() {
  const station = active;
  const steps = challenges[station.id] ?? molecules;
  const title = node("h2", station.title);
  title.tabIndex = -1;
  mission.hidden = false;
  mission.replaceChildren(title);
  if (round === steps.length) {
    completed.add(station.id);
    try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch {}
    renderMap();
    mission.append(node("p", completed.size === stations.length ? "Você completou todas as missões! Experimente o simulado de Ciências." : "Missão concluída! Volte ao mapa para explorar outra estação."));
    if (completed.size === stations.length) {
      const quiz = node("a", "Ir para o simulado");
      quiz.href = "./ciencias.html#simulado";
      quiz.className = "button primary";
      mission.append(quiz);
    }
  } else {
    mission.append(node("p", `Desafio ${round + 1} de ${steps.length}`));
    if (station.id === "molecules") renderMolecule(steps[round]);
    else renderChallenge(steps[round]);
  }
  mission.append(button("Voltar ao mapa", () => {
    active = undefined;
    mission.hidden = true;
    document.querySelector('[data-direction="left"]').focus();
  }));
  title.focus();
}

function renderChallenge([prompt, choices, correctIndex, explanation]) {
  mission.append(node("h3", prompt));
  const options = node("div", "");
  options.className = "quiz-options";
  const feedback = node("p", "");
  feedback.setAttribute("role", "status");
  feedback.className = "feedback";
  choices.forEach((choice, index) => {
    options.append(button(choice, () => {
      if (index !== correctIndex) {
        feedback.textContent = `Tente outra vez. Dica: ${explanation}`;
        return;
      }
      feedback.textContent = `Acertou! ${explanation}`;
      for (const option of options.children) option.disabled = true;
      showContinue(feedback);
    }));
  });
  mission.append(options, feedback);
}

function renderMolecule([label, recipe]) {
  mission.append(node("h3", `Monte o modelo de ${label}`));
  mission.append(node("p", "Toque nos símbolos para colocar átomos na bancada. Use a fórmula para escolher as quantidades."));
  const bench = node("div", "");
  bench.className = "atoms";
  bench.setAttribute("aria-live", "polite");
  const choices = node("div", "");
  choices.className = "actions";
  const feedback = node("p", "");
  feedback.setAttribute("role", "status");
  feedback.className = "feedback";

  function updateBench() {
    bench.replaceChildren(...selectedAtoms.map(symbol => {
      const atom = node("span", symbol);
      atom.className = "atom";
      atom.dataset.symbol = symbol;
      return atom;
    }));
    if (!selectedAtoms.length) bench.textContent = "Bancada vazia";
  }

  for (const atom of atoms) choices.append(button(atom, () => {
    if (selectedAtoms.length >= 6) {
      feedback.textContent = "Remova um átomo para abrir espaço na bancada.";
      return;
    }
    selectedAtoms.push(atom);
    feedback.textContent = "";
    updateBench();
  }));
  choices.append(button("Remover último", () => {
    selectedAtoms.pop();
    feedback.textContent = "";
    updateBench();
  }));
  choices.append(button("Conferir molécula", () => {
    const valid = atoms.every(symbol =>
      selectedAtoms.filter(atom => atom === symbol).length === (recipe[symbol] ?? 0)
    );
    if (!valid) {
      feedback.textContent = "Confira os números pequenos. Um símbolo sem número vale um átomo.";
      return;
    }
    feedback.textContent = "Modelo correto! Você escolheu todos os átomos indicados na fórmula.";
    for (const option of choices.children) option.disabled = true;
    showContinue(feedback);
  }));

  updateBench();
  mission.append(bench, choices, feedback);
}

function showContinue(feedback) {
  const next = button("Continuar", () => {
    round++;
    selectedAtoms = [];
    renderMission();
  });
  next.className = "primary";
  feedback.after(next);
  next.focus();
}

document.querySelectorAll("[data-direction]").forEach(control => {
  control.onclick = () => move(control.dataset.direction);
});
document.querySelectorAll("[data-mission]").forEach(control => {
  control.onclick = () => start(stations.find(item => item.id === control.dataset.mission));
});
document.addEventListener("keydown", event => {
  if (!active && Object.hasOwn(keyDirections, event.key)) {
    event.preventDefault();
    move(keyDirections[event.key]);
  }
});
renderMap();
