document.addEventListener("DOMContentLoaded", function () {
    var quizList = document.getElementById("quizList");
    quizList.innerHTML = "\n    <ul>\n      <li><a href=\"/vrai-faux\">\uD83D\uDC1D Quiz Vrai ou Faux \u2013 Les Abeilles</a></li>\n      <li><a href=\"/qcm\">\uD83C\uDF0D Quiz QCM \u2013 Th\u00E8me g\u00E9n\u00E9ral</a></li>\n    </ul>\n  ";
    console.log("Quiz affichés !");
});
