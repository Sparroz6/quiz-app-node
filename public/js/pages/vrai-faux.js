document.addEventListener("DOMContentLoaded", function () {
    var userRole = localStorage.getItem("role");
    var deleteButtons = document.querySelectorAll(".delete-question");
    if (userRole === "admin") {
        deleteButtons.forEach(function (btn) {
            btn.style.display = "inline";
            btn.addEventListener("click", function (e) {
                var target = e.target;
                var question = target.parentElement;
                if (confirm("Supprimer cette question ?")) {
                    question === null || question === void 0 ? void 0 : question.remove();
                    alert("Question supprimée !");
                }
            });
        });
    }
});
