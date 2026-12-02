const questions = [
  ["O que caracteriza a Química moderna?", ["Busca da imortalidade", "Teste de explicações com evidências", "Uso exclusivo de metais"], 1, "A Química moderna usa observações e testes para avaliar explicações."],
  ["Qual exemplo combina Química e agricultura?", ["Organizar o calendário de colheita", "Desenhar placas para o campo", "Estudar nutrientes de um fertilizante"], 2, "Fertilizantes fornecem nutrientes para as plantas."],
  ["Em uma tempestade, qual par é formado por matéria?", ["Ar e gotas de chuva", "Luz e som", "Ar e luz"], 0, "O ar e as gotas têm massa e ocupam espaço."],
  ["Em quais estados está a água quente e o vapor de um gêiser?", ["Sólido e líquido", "Líquido e gasoso", "Sólido e gasoso"], 1, "O jato contém água líquida e vapor de água."],
  ["Qual medida descreve o espaço ocupado por um objeto?", ["Massa", "Elasticidade", "Volume"], 2, "O volume mede o espaço ocupado."],
  ["Uma pedra mergulha e o nível da água sobe. Que propriedade explica o deslocamento?", ["Impenetrabilidade", "Divisibilidade", "Elasticidade"], 0, "A pedra desloca a água do espaço que passa a ocupar."],
  ["Qual propriedade explica a redução do volume do ar quando ele é pressionado?", ["Elasticidade", "Compressibilidade", "Divisibilidade"], 1, "A pressão pode fazer o gás ocupar um espaço menor."],
  ["Qual par de ações exemplifica divisibilidade e elasticidade, nessa ordem?", ["Pesar farinha e cortar papel", "Soltar um elástico esticado e quebrar chocolate", "Partir chocolate e soltar um elástico esticado"], 2, "Partir divide o material. O elástico recupera a forma."],
  ["Em qual escala se estuda uma molécula de água?", ["Submicroscópica", "Macroscópica", "Microscópica observável com microscópio óptico comum"], 0, "Moléculas são pequenas demais para um microscópio óptico comum."],
  ["Qual a composição de uma molécula de CO₂?", ["Dois carbonos e um oxigênio", "Um carbono e dois oxigênios", "Dois carbonos e dois oxigênios"], 1, "O ₂ acompanha apenas o O. C sem número indica um carbono."],
  ["Quantos átomos há ao todo em uma molécula de NH₃?", ["Dois", "Três", "Quatro"], 2, "Some um nitrogênio e três hidrogênios."],
  ["Qual é o símbolo do cálcio?", ["Ca", "CA", "C"], 0, "Cálcio é Ca, com a segunda letra minúscula. C é carbono."],
  ["Qual é uma substância simples?", ["CO₂", "N₂", "HCl"], 1, "N₂ tem dois átomos do mesmo elemento, o nitrogênio."],
  ["O que descreve uma amostra de água que contém apenas H₂O?", ["Mistura de gases", "Substância simples", "Substância pura composta"], 2, "A amostra tem uma única substância, formada por hidrogênio e oxigênio."],
  ["Quantas fases aparecem em uma mistura de água e óleo em repouso?", ["Duas", "Uma", "Três"], 0, "As duas camadas de líquido são fases distintas."],
  ["Em água com açúcar totalmente dissolvido, qual é o soluto?", ["Água", "Açúcar", "A solução toda"], 1, "O açúcar é o que foi dissolvido. A água é o solvente."],
  ["Qual é um exemplo de mistura com fases líquida e gasosa?", ["Areia e sal secos", "Ar sem poeira", "Refrigerante com bolhas"], 2, "O refrigerante líquido e as bolhas de gás formam duas fases."],
  ["Qual situação envolve formação de novas substâncias?", ["Ferro enferrujando", "Gelo derretendo", "Papel rasgado"], 0, "O ferro reage e forma os compostos presentes na ferrugem."],
  ["Na equação HCl + NaOH → NaCl + H₂O, quais são os produtos?", ["HCl e NaOH", "NaCl e H₂O", "HCl e H₂O"], 1, "Os produtos aparecem depois da seta e são as substâncias formadas."],
  ["Por que as bolhas na água fervendo não provam que ocorreu uma reação?", ["A água virou oxigênio", "As bolhas são sólidas", "As bolhas são vapor da própria água"], 2, "A água passa ao estado gasoso e mantém a composição H₂O."]
];

const quiz = document.querySelector("#quiz");
const answers = [];
let selected;

function element(tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}

function render() {
  selected = undefined;
  const position = answers.length;
  if (position === questions.length) {
    const score = answers.filter((answer, index) => answer === questions[index][2]).length;
    const title = element("h3", `Resultado · ${score} de ${questions.length} acertos`);
    const review = document.createElement("ol");
    questions.forEach(([prompt, options, correct, explanation], index) => {
      const item = element("li", prompt);
      const result = answers[index] === correct ? "Acertou." : `Sua resposta foi ${options[answers[index]]}.`;
      item.append(element("p", `${result} Resposta correta: ${options[correct]}. ${explanation}`));
      review.append(item);
    });
    const restart = element("button", "Refazer simulado");
    restart.onclick = () => { answers.length = 0; render(); };
    quiz.replaceChildren(title, review, restart);
    title.tabIndex = -1;
    title.focus();
    return;
  }

  const [prompt, options] = questions[position];
  const title = element("h3", `Questão ${position + 1} de ${questions.length} · ${prompt}`);
  const progress = document.createElement("progress");
  progress.max = questions.length;
  progress.value = position;
  progress.setAttribute("aria-label", "Questões respondidas");
  const choices = document.createElement("div");
  choices.className = "quiz-options";
  const next = element("button", position === questions.length - 1 ? "Ver resultado" : "Próxima");
  next.className = "primary";
  next.disabled = true;

  options.forEach((option, index) => {
    const button = element("button", option);
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => {
      selected = index;
      for (const choice of choices.children) choice.setAttribute("aria-pressed", String(choice === button));
      next.disabled = false;
    };
    choices.append(button);
  });
  next.onclick = () => {
    if (selected === undefined) return;
    answers.push(selected);
    render();
  };
  quiz.replaceChildren(title, progress, choices, next);
  title.tabIndex = -1;
  title.focus();
}

document.querySelector("#start").onclick = render;
