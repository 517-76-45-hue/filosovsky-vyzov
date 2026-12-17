const questions = [
  {
    text: "Что для тебя дороже всего в споре?",
    answers: [
      { text: "Найти истину через честные вопросы", philosopher: "socrates" },
      { text: "Привести ясные доводы и систему", philosopher: "aristotle" },
      { text: "Бросить вызов общепринятым правилам", philosopher: "nietzsche" },
      { text: "Проверить, справедлив ли поступок для каждого", philosopher: "kant" }
    ]
  },
  {
    text: "Какая задача кажется тебе самой важной?",
    answers: [
      { text: "Разобраться в собственных мыслях и сомнениях", philosopher: "descartes" },
      { text: "Научиться спокойно принимать жизнь такой, какая она есть", philosopher: "stoics" },
      { text: "Избавляться от лишнего и ценить простое счастье", philosopher: "epicurus" },
      { text: "Изменить несправедливые общественные условия", philosopher: "marx" }
    ]
  },
  {
    text: "Как ты ищешь смысл?",
    answers: [
      { text: "Через гармонию знаний и идеалов", philosopher: "plato" },
      { text: "Через свободный выбор и ответственность", philosopher: "sartre" },
      { text: "Через принятие абсурда и проживание жизни до конца", philosopher: "camus" },
      { text: "Через вопросы о бытии и времени", philosopher: "heidegger" }
    ]
  },
  {
    text: "Как должен поступать человек перед сложным выбором?",
    answers: [
      { text: "Следовать долгу и универсальному принципу", philosopher: "kant" },
      { text: "Выбрать то, что развивает его добродетель", philosopher: "aristotle" },
      { text: "Создать собственные ценности вопреки толпе", philosopher: "nietzsche" },
      { text: "Действовать достойно и в гармонии с обществом", philosopher: "confucius" }
    ]
  },
  {
    text: "Что вызывало бы в тебе сильнейшее внутреннее сомнение?",
    answers: [
      { text: "Непостоянство и страдание вокруг", philosopher: "buddha" },
      { text: "Необходимость сделать выбор без готового ответа", philosopher: "kierkegaard" },
      { text: "Ограничение свободы и навязанная роль", philosopher: "beauvoir" },
      { text: "Невозможность точно объяснить своё мышление", philosopher: "wittgenstein" }
    ]
  },
  {
    text: "Какое общество тебе ближе?",
    answers: [
      { text: "Где люди способны изменить несправедливые системы", philosopher: "marx" },
      { text: "Где каждый принимает мир таким, каков он есть", philosopher: "schopenhauer" },
      { text: "Где государство и природа работают в едином порядке", philosopher: "spinoza" },
      { text: "Где люди живут естественно и без лишних правил", philosopher: "laozi" }
    ]
  },
  {
    text: "Что больше всего помогает тебе сохранять спокойствие?",
    answers: [
      { text: "Контролировать только то, что зависит от меня", philosopher: "stoics" },
      { text: "Ценить дружбу и радость настоящего момента", philosopher: "epicurus" },
      { text: "Осознать, что я сам отвечаю за свои решения", philosopher: "sartre" },
      { text: "Продолжать жить, даже если не существует готового смысла", philosopher: "camus" }
    ]
  },
  {
    text: "Что происходит с истиной и миром?",
    answers: [
      { text: "Они становятся яснее в процессе развития истории", philosopher: "hegel" },
      { text: "Истинные идеи существуют независимо от времени", philosopher: "plato" },
      { text: "Всё меняется, а перемены являются основой реальности", philosopher: "heraclitus" },
      { text: "Истина создаётся смелым переосмыслением привычного", philosopher: "nietzsche" }
    ]
  },
  {
    text: "Что является основой хорошей жизни вместе?",
    answers: [
      { text: "Разумная мера и воспитанные привычки", philosopher: "aristotle" },
      { text: "Уважение, семейные связи и общественный порядок", philosopher: "confucius" },
      { text: "Мужественная публичная забота о общем мире", philosopher: "arendt" },
      { text: "Сочувствие и готовность нести ответственность за другого", philosopher: "weil" }
    ]
  },
  {
    text: "Какая фраза тебе ближе всего?",
    answers: [
      { text: "«Сначала проверь границы своего знания»", philosopher: "kant" },
      { text: "«Правда начинается там, где человек берёт выбор на себя»", philosopher: "kierkegaard" },
      { text: "«Прежде чем спорить, исследуй собственное незнание»", philosopher: "socrates" },
      { text: "«Власть над человеком начинается с языка и привычки к порядку»", philosopher: "foucault" }
    ]
  }
];

const profiles = {
  socrates: {
    name: "Сократ",
    icon: "Σ",
    text: "Ты задаёшь вопросы там, где другие хотят получить готовые ответы. Тебе ближе сократовский диалог: не украшать незнание уверенностью, а честно исследовать мысли."
  },
  aristotle: {
    name: "Аристотель",
    icon: "△",
    text: "Ты ищешь систему, меру и практический смысл. Как Аристотель, ты склонен соединять наблюдения с добродетелью и искать благую жизнь в конкретных поступках."
  },
  nietzsche: {
    name: "Ницше",
    icon: "ϟ",
    text: "Ты не принимаешь навязанные ценности и готов переосмыслить привычные рамки. Тебе близко стремление Ницше к самостоятельному творению смысла и смелой жизни."
  },
  kant: {
    name: "Кант",
    icon: "⚖",
    text: "Ты оцениваешь поступки по принципам и уважению к человеку. Как Кант, ты хочешь проверить решение универсальным правилом и сохранить в нем человеческое достоинство."
  },
  descartes: {
    name: "Декарт",
    icon: "⊙",
    text: "Ты начинаешь с сомнения и ясно разделяешь то, что можно доказать. Тебе близок декартовский поиск надёжных оснований для мышления."
  },
  stoics: {
    name: "Стоики",
    icon: "◆",
    text: "Ты стремишься сохранять внутреннюю опору независимо от событий. Близкие тебе стоики советовали различать контролируемое и случайное и действовать добродетельно."
  },
  epicurus: {
    name: "Эпикур",
    icon: "☼",
    text: "Ты ценишь спокойствие, дружбу и простые радости. Тебе близка эпикурейская идея счастья как отсутствия тревоги и избыточных желаний."
  },
  marx: {
    name: "Маркс",
    icon: "⚒",
    text: "Ты замечаешь связи между личной жизнью и общественными системами. Как Маркс, ты склонен искать причины несправедливости и возможность реального изменения."
  },
  plato: {
    name: "Платон",
    icon: "Ⅱ",
    text: "Ты ищешь идею позади изменчивых явлений и веришь в силу знания. Тебе близка платоновская любовь к вечным образцам справедливости и истины."
  },
  sartre: {
    name: "Сартр",
    icon: "→",
    text: "Ты принимаешь ответственность за собственный выбор. Тебе близна экзистенциальная мысль Сартра: человек существует раньше предписанного ему смысла и сам его создаёт."
  },
  camus: {
    name: "Камю",
    icon: "☀",
    text: "Ты способен продолжать жить и творить смысл без готового ответа вселенной. Тебе близно камюсовское противостояние абсурду через бунт, свободу и солидарность."
  },
  heidegger: {
    name: "Хайдеггер",
    icon: "◯",
    text: "Ты замечаешь вопрос о бытии за повседневной суетой. Тебе близна попытка Хайдеггера исследовать время, присутствие и подлинность."
  },
  confucius: {
    name: "Конфуций",
    icon: "和",
    text: "Ты ценишь отношения, воспитание и общественную гармонию. Тебе близна конфуцианская идея добродетельного поведения как основы семьи и общества."
  },
  buddha: {
    name: "Будда",
    icon: "☸",
    text: "Ты стремишься увидеть причину страдания и выйти за границы привычного вожделения. Тебе близны внимание, осознанность и путь освобождения от привязанности."
  },
  kierkegaard: {
    name: "Кьеркегор",
    icon: "↯",
    text: "Для тебя выбор — это не формальная задача, а настоящее испытание личности. Тебе близна кьеркегоровская мысль о тревоге, вере и ответственности перед самим собой."
  },
  beauvoir: {
    name: "Симона де Бовуар",
    icon: "♀",
    text: "Ты сомневаешься в навязанных ролях и защищаешь свободу личности. Тебе близна мысль де Бовуар о том, что человек рождается свободным в своём проекте и не сводится к внешним ожиданиям."
  },
  wittgenstein: {
    name: "Витгенштейн",
    icon: "◇",
    text: "Ты обращаешь внимание на язык, который формирует мысли. Тебе близен витгенштейновский метод разбора понятий и понимания смысла через его употребление."
  },
  schopenhauer: {
    name: "Шопенгауэр",
    icon: "≈",
    text: "Ты остро замечаешь конфликт желаний и реальности. Тебе близно шопенгауэровское внимание к воле, страданию, состраданию и внутреннему миру."
  },
  spinoza: {
    name: "Спиноза",
    icon: "∞",
    text: "Ты ищешь целостную картину мира и связи между разумом и природой. Тебе близна спинозовская идея свободы как понимания необходимости."
  },
  laozi: {
    name: "Лаоцзы",
    icon: "水",
    text: "Ты ценишь естественность, гибкость и действие без лишнего принуждения. Тебе близен даосский принцип у-вэй: действовать бережно и в соответствии с миром."
  },
  heraclitus: {
    name: "Гераклит",
    icon: "🔥",
    text: "Ты видишь в переменах не хаос, а главный закон бытия. Тебе близна гераклитовская мысль о единстве противоположностей и вечном течении."
  },
  hegel: {
    name: "Гегель",
    icon: "↗",
    text: "Ты любишь видеть процесс внутри истории и противоречия внутри идеи. Тебе близен гегелевский взгляд на развитие как движение через противоположности."
  },
  arendt: {
    name: "Ханна Арендт",
    icon: "◎",
    text: "Ты ценишь публичную жизнь, действие и способность человека начинать новое. Тебе близна арендтовская мысль о свободе как коллективном появлении между людьми."
  },
  weil: {
    name: "Симона Вейль",
    icon: "✦",
    text: "Ты воспринимаешь внимание как форму уважения и не можешь оставаться равнодушным к чужому страданию. Тебе близна мысль Вейль о внимании, справедливости и служении другим."
  },
  foucault: {
    name: "Фуко",
    icon: "⌖",
    text: "Ты замечаешь скрытую власть в языке, институтах и привычных правилах. Тебе близен фукольдовский анализ дисциплины, знания и способов освобождения."
  }
};

let current = 0;
let counts = {};
let answered = false;

const quiz = document.querySelector("#quiz");
const result = document.querySelector("#result");
const questionNumber = document.querySelector("#questionNumber");
const questionText = document.querySelector("#questionText");
const answersContainer = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#nextButton");
const progress = document.querySelector("#progress");

function renderQuestion() {
  answered = false;
  const item = questions[current];
  questionNumber.textContent = `ВОПРОС ${current + 1} ИЗ ${questions.length}`;
  questionText.textContent = item.text;
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? "Узнать ответ" : "Далее";
  progress.style.width = `${((current + 1) / questions.length) * 100}%`;
  answersContainer.innerHTML = "";

  item.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(button, answer));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(button, answer) {
  if (answered) return;
  answered = true;
  counts[answer.philosopher] = (counts[answer.philosopher] || 0) + 1;

  document.querySelectorAll(".answer").forEach((item) => {
    item.disabled = true;
  });
  button.classList.add("correct");

  feedback.textContent = `Тебе близка линия мышления: ${profiles[answer.philosopher].name}.`;
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  current += 1;
  if (current < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  let winner = null;
  let winnerCount = -1;
  Object.entries(counts).forEach(([key, count]) => {
    if (count > winnerCount) {
      winner = key;
      winnerCount = count;
    }
  });

  const profile = profiles[winner] || profiles.socrates;
  document.querySelector("#resultIcon").textContent = profile.icon;
  document.querySelector("#resultTitle").textContent = `Ты близок философу ${profile.name}`;
  document.querySelector("#resultText").textContent = profile.text;
}

document.querySelector("#restartButton").addEventListener("click", () => {
  current = 0;
  counts = {};
  result.classList.add("hidden");
  quiz.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
