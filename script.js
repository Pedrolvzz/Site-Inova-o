
// ==================================
// NAVEGAÇÃO ENTRE SLIDES
// ==================================

const slides = document.querySelectorAll('.slide');

let current = 0;

function goTo(index) {

  current = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === current);
  });

  document.getElementById('currentSlide').textContent =
    String(current + 1).padStart(2, '0');

  document.getElementById('progressBar').style.width =
    ((current + 1) / slides.length * 100) + '%';
}

function nextSlide() {
  goTo(current + 1);
}

function previousSlide() {
  goTo(current - 1);
}

// Navegação pelo teclado

document.addEventListener('keydown', (e) => {

  if (e.key === 'ArrowRight' && current < slides.length - 1) {
    nextSlide();
  }

  if (e.key === 'ArrowLeft' && current > 0) {
    previousSlide();
  }

});


// ==================================
// PERGUNTAS DO QUIZ
// ==================================

const questions = [

  {
    question: "Qual é a principal ideia da economia circular?",

    answers: [
      "Produzir cada vez mais produtos",
      "Manter materiais em uso pelo maior tempo possível",
      "Descartar tudo após a utilização",
      "Substituir todos os materiais por plástico"
    ],

    correct: 1
  },

  {
    question: "O que pode ser produzido a partir de garrafas PET recicladas?",

    answers: [
      "Fibras para tecidos",
      "Combustível nuclear",
      "Vidro natural",
      "Madeira maciça"
    ],

    correct: 0
  },

  {
    question: "Qual atitude representa o consumo consciente?",

    answers: [
      "Comprar produtos sem necessidade",
      "Descartar objetos ainda úteis",
      "Reutilizar materiais e evitar desperdícios",
      "Trocar todos os produtos frequentemente"
    ],

    correct: 2
  },

  {
    question: "Qual é a relação entre lixo e inovação?",

    answers: [
      "O lixo não possui qualquer valor",
      "Resíduos podem ser transformados em novos recursos",
      "A inovação depende apenas de tecnologia digital",
      "Reciclar impede o desenvolvimento industrial"
    ],

    correct: 1
  }

];


// ==================================
// VARIÁVEIS DO QUIZ
// ==================================

let questionIndex = 0;
let score = 0;
let selectedAnswer = null;


// ==================================
// CARREGAR PERGUNTA
// ==================================

function loadQuestion() {

  const q = questions[questionIndex];

  selectedAnswer = null;

  document.getElementById('questionNumber').textContent =
    `QUESTÃO 0${questionIndex + 1} / 04`;

  document.getElementById('question').textContent =
    q.question;

  document.getElementById('quizBar').style.width =
    ((questionIndex) / questions.length * 100) + '%';

  document.getElementById('nextQuestion').disabled = true;

  const answersContainer =
    document.getElementById('answers');

  answersContainer.innerHTML = '';

  q.answers.forEach((answer, index) => {

    const button = document.createElement('button');

    button.className = 'answer';

    button.textContent =
      `${String.fromCharCode(65 + index)}. ${answer}`;

    button.addEventListener('click', () => {

      document.querySelectorAll('.answer').forEach(btn => {
        btn.classList.remove('selected');
      });

      button.classList.add('selected');

      selectedAnswer = index;

      document.getElementById('nextQuestion').disabled = false;

    });

    answersContainer.appendChild(button);

  });

}


// ==================================
// PRÓXIMA PERGUNTA
// ==================================

function nextQuestion() {

  if (selectedAnswer === null) return;

  if (selectedAnswer === questions[questionIndex].correct) {
    score++;
  }

  questionIndex++;

  if (questionIndex < questions.length) {

    loadQuestion();

  } else {

    showResult();

  }

}


// ==================================
// RESULTADO FINAL
// ==================================

function showResult() {

  document.getElementById('quizContent').style.display = 'none';

  document.getElementById('result').style.display = 'block';

  document.getElementById('score').textContent =
    `${score}/${questions.length}`;

  let title = '';
  let message = '';

  if (score === 4) {

    title = 'Mente inovadora.';

    message =
      'Impressionante! Você compreendeu como a sustentabilidade e a inovação podem caminhar juntas.';

  } else if (score >= 2) {

    title = 'No caminho certo.';

    message =
      'Você já tem uma boa percepção sobre o reaproveitamento de recursos. Continue explorando novas possibilidades.';

  } else {

    title = 'Toda mudança começa.';

    message =
      'Ainda há muito para descobrir! Volte aos slides, explore as ideias e tente novamente.';

  }

  document.getElementById('resultTitle').textContent = title;

  document.getElementById('resultText').textContent = message;

}


// ==================================
// REINICIAR QUIZ
// ==================================

function restartQuiz() {

  questionIndex = 0;
  score = 0;
  selectedAnswer = null;

  document.getElementById('quizContent').style.display = 'block';

  document.getElementById('result').style.display = 'none';

  loadQuestion();

}


// ==================================
// INICIALIZAÇÃO
// ==================================

loadQuestion();

goTo(0);
