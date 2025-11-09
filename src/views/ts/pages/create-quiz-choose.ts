document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chooseQuizTypeForm") as HTMLFormElement | null;

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const titleInput = document.getElementById("quizTitle") as HTMLInputElement;
    const typeInput = document.querySelector(
      'input[name="quizType"]:checked'
    ) as HTMLInputElement | null;

    if (!titleInput.value.trim() || !typeInput) {
      alert("Titre et type de quiz requis.");
      return;
    }

    const title = encodeURIComponent(titleInput.value.trim());
    const type = typeInput.value;

    if (type === "vrai-faux") {
      window.location.href = `/create-quiz-vf?title=${title}`;
    } else if (type === "qcm") {
      window.location.href = `/create-quiz-qcm?title=${title}`;
    }
  });
});
