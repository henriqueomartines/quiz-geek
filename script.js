const quizForm = document.getElementById("quiz-form");
const result = document.getElementById("result");

const answers = {
  q1: "correct",
  q2: "correct",
  q3: "correct",
};

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;
  let allAnswered = true;

  Object.keys(answers).forEach((questionName) => {
    const selected = quizForm.querySelector(`input[name="${questionName}"]:checked`);
    const feedback = document.getElementById(`feedback-${questionName}`);

    feedback.textContent = "";
    feedback.className = "feedback";

    if (!selected) {
      allAnswered = false;
      feedback.textContent = "Selecione uma resposta antes de finalizar.";
      feedback.classList.add("wrong");
      return;
    }

    if (selected.value === answers[questionName]) {
      score += 1;
      feedback.textContent = "Acertou!";
      feedback.classList.add("correct");
      return;
    }

    feedback.textContent = "Errou!";
    feedback.classList.add("wrong");
  });

  if (!allAnswered) {
    result.textContent = "Responda todas as perguntas para ver sua pontuação final.";
    return;
  }

  result.textContent = `Sua pontuação final foi ${score} de ${Object.keys(answers).length}.`;
});
