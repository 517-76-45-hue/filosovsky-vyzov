const questions = [
  {
    text: "Перед тобой закрытая дверь и неоткрытый замок. Что ты сделаешь?",
    answers: [
      { text: "Изучу материал двери и закончившуюся механику замка", points: 1 },
      { text: "Буду утверждать, что дверь уже открыта, пока не доказано обратное", points: 3 },
      { text: "Поставлю под сомнение само понятие двери", points: 2 },
      { text: "Открою и пойму суть через действие", points: 2 }
    ],
    explanation: "Это испытание на способ мышления: наблюдение, сомнение, соматическая практика или радикальная абстракция."
  },
  {
    text: "Если человек полностью доверяет своим чувствам, что ты скажешь ему?",
    answers: [
      { text: "Чувства — единственная реальность", points: 2 },
      { text: "Ощущения нужны, но разум проверяет их достоверность", points: 3 },
      { text: "Ничего из этого нельзя знать наверняка", points: 2 },
      { text: "Главное не знание, а полезный результат", points: 1 }
    ],
    explanation: "Рационализм, эмпиризм, скептицизм и прагматизм дают разные ответы на один вопрос."
  },
  {
    text: "Какой из этих принципов ближе тебе?",
    answers: [
      { text: "Живи так, чтобы поступки могли стать общим законом", points: 3 },
      { text: "Твой выбор имеет смысл только в том деле, что ты делаешь", points: 2 },
      { text: "Следуй тому, что приносит больше пользы всем", points: 1 },
      { text: "Добро — это развитие собственного потенциала", points: 2 }
    ],
    explanation: "Каждый выбор указывает на этику долга, экзистенциализм, утилитаризм или аристотелизм."
  },
  {
    text: "Что важнее для свободы?",
    answers: [
      { text: "Отсутствие внешнего принуждения", points: 1 },
      { text: "Способность осознанно выбирать свои цели", points: 3 },
      { text: "Возможность делать всё, что хочется", points: 1 },
      { text: "Свобода от иллюзии собственного Я", points: 2 }
    ],
    explanation: "Свобода может означать независимость, автономию, отсутствие ограничений или освобождение от эго."
  },
  {
    text: "Какую задачу ты считаешь наиболее важной?",
    answers: [
      { text: "Найти одну универсальную истину", points: 2 },
      { text: "Улучшить жизнь конкретных людей здесь и сейчас", points: 1 },
      { text: "Научиться задавать лучшие вопросы", points: 3 },
      { text: "Признать, что смысла изначально нет — и создать свой", points: 2 }
    ],
    explanation: "Философия рождается не только из ответов, но и из честного отношения к неизвестному."
  },
  {
    text: "Перед тобой спор о справедливости. Как ты начнёшь его решать?",
    answers: [
      { text: "Сравню последствия решения для всех участников", points: 1 },
      { text: "Проверю, соблюдены ли права каждого человека", points: 3 },
      { text: "Посмотрю, что считают справедливым люди в этой ситуации", points: 2 },
      { text: "Поискать общую добродетель, а не чьи-то интересы", points: 2 }
    ],
    explanation: "Концепции справедливости различаются: права, результаты, ценности сообщества и добродетели."
  },
  {
    text: "Что тебя больше всего раздражает в чужих убеждениях?",
    answers: [
      { text: "Непроверяемые утверждения", points: 3 },
      { text: "Отсутствие ясного практического смысла", points: 1 },
      { text: "Нежелание учитывать другой опыт", points: 2 },
      { text: "Каменная уверенность в собственной правоте", points: 2 }
    ],
    explanation: "Критическое мышление требует доказательств, практики, открытости и готовности сомневаться."
  },
  {
    text: "Можно ли считать поступок хорошим, если у него плохие последствия?",
    answers: [
      { text: "Да, если намерение было безупречно", points: 2 },
      { text: "Нет, важны прежде всего реальные последствия", points: 1 },
      { text: "Нужно оценивать и намерения, и последствия", points: 3 },
      { text: "Хороший поступок должен соответствовать добродетелям", points: 2 }
    ],
    explanation: "Деонтология, утилитаризм и этика добродетели оценивают поступки разными способами."
  },
  {
    text: "Как ты относишься к идее судьбы?",
    answers: [
      { text: "Будущее уже определено, но не всё нам известно", points: 1 },
      { text: "Судьбы нет: будущее создаётся нашими решениями", points: 3 },
      { text: "Часть событий предопределена, часть зависит от нас", points: 2 },
      { text: "Слово «судьба» полезно как метафора личного пути", points: 2 }
    ],
    explanation: "Вопрос о свободе воли противостоит детерминизму и связан с компатибилизмом."
  },
  {
    text: "Что делает твою жизнь более осмысленной?",
    answers: [
      { text: "Создание нового и забота о близких", points: 3 },
      { text: "Достижение целей и признание", points: 1 },
      { text: "Понимание себя и мира", points: 2 },
      { text: "Свобода выбирать смысл самостоятельно", points: 2 }
    ],
    explanation: "Смысл можно находить в отношениях, познании, достижениях и творческом выборе."
  }
];

let current = 0;
let score = 0;
let answered = false;

const quiz = document.querySelector("#quiz");
const result = document.querySelector("#result");
const questionNumber = document.querySelector("#questionNumber");
const questionText = document.querySelector("#questionText");
const answersContainer = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#nextButton");
const scoreValue = document.querySelector("#scoreValue");
const progress = document.querySelector("#progress");

function renderQuestion() {
  answered = false;
  const item = questions[current];
  questionNumber.textContent = `ВОПРОС ${current + 1} ИЗ ${questions.length}`;
  questionText.textContent = item.text;
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? "Узнать результат" : "Далее";
  progress.style.width = `${((current + 1) / questions.length) * 100}%`;
  answersContainer.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(button, answer, index));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(button, answer) {
  if (answered) return;
  answered = true;
  score += answer.points;
  scoreValue.textContent = score;

  document.querySelectorAll(".answer").forEach((item) => {
    item.disabled = true;
  });
  button.classList.add(answer.points === 3 ? "correct" : "selected");

  feedback.textContent = questions[current].explanation;
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  current += 1;
  if (current < questions.length) renderQuestion();
  else showResult();
});

function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  const icon = document.querySelector("#resultIcon");
  const title = document.querySelector("#resultTitle");
  const text = document.querySelector("#resultText");

  if (score >= 24) {
    icon.textContent = "?";
    title.textContent = "Мыслитель-критик";
    text.textContent = "Ты умеешь сомневаться, проверять предпосылки и искать строгие основания для решений. Твой следующий шаг — сформулировать собственную систему вопросов.";
  } else if (score >= 17) {
    icon.textContent = "△";
    title.textContent = "Искатель смысла";
    text.textContent = "Ты держишь разумный баланс между опытом, идеями и действием. Ты не спешишь принимать готовые ответы и готов исследовать несколько точек зрения.";
  } else {
    icon.textContent = "→";
    title.textContent = "Практический гуманист";
    text.textContent = "Для тебя важны конкретные дела и полезные последствия. Ты предпочитаешь превращать идеи в действия и проверять их на реальных людях.";
  }
}

document.querySelector("#restartButton").addEventListener("click", () => {
  current = 0;
  score = 0;
  scoreValue.textContent = "0";
  result.classList.add("hidden");
  quiz.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
