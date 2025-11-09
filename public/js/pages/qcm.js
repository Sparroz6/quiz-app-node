document.addEventListener("DOMContentLoaded", function () {
    var userRole = localStorage.getItem("role");
    var deleteButtons = document.querySelectorAll(".delete-question");
    var submitBtn = document.getElementById("submitQuiz");
    var result = document.getElementById("result");
    //Si admin, activer les boutons de suppression
    if (userRole === "admin") {
        deleteButtons.forEach(function (btn) {
            btn.style.display = "inline";
            btn.addEventListener("click", function (e) {
                var target = e.target;
                var question = target.closest(".question");
                if (confirm("Supprimer cette question ?")) {
                    question === null || question === void 0 ? void 0 : question.remove();
                    alert("Question supprimée !");
                }
            });
        });
    }
    //Correction
    submitBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var answers = {
            q1: "b",
            q2: "b",
            q3: "b",
            q4: "b",
            q5: "c",
        };
        var score = 0;
        var total = 0;
        Object.keys(answers).forEach(function (key) {
            var selected = document.querySelector("input[name=\"".concat(key, "\"]:checked"));
            if (selected) {
                total++;
                if (selected.value === answers[key])
                    score++;
            }
        });
        result.textContent = "R\u00E9sultat : ".concat(score, "/").concat(total);
    });
});
