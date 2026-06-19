let quizData = [];
let answers = [];

async function loadQuiz() {

    try {
        let res = await fetch("http://127.0.0.1:8000/get-quiz/");
        let data = await res.json();

        console.log("API DATA:", data);

        if (!data.questions || data.questions.length === 0) {
            document.getElementById("content").innerHTML =
                "<h3>No quiz assigned</h3>";
            return;
        }

        quizData = data.questions;

        renderQuiz();

    } catch (err) {
        console.log(err);
        document.getElementById("content").innerHTML =
            "<h3>Error loading quiz</h3>";
    }
}


function renderQuiz() {

    let html = "";

    quizData.forEach((q, i) => {
        html += `<div class="question">
                    <h3>${i + 1}. ${q.question}</h3>`;

        q.options.forEach((opt, j) => {
            html += `<div class="option" onclick="selectAnswer(${i}, ${j}, this)">
                        ${opt}
                     </div>`;
        });

        html += `</div>`;
    });

    html += `<button class="submit-btn" onclick="submitQuiz()">Submit</button>
             <h3 id="result"></h3>`;

    document.getElementById("content").innerHTML = html;
}


function selectAnswer(qIndex, optionIndex, element) {

    answers[qIndex] = optionIndex;

    let options = element.parentElement.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");
}


async function submitQuiz() {

    let name = localStorage.getItem("name") || "Student";

    let payload = {
        name: name,
        questions: quizData.map((q, i) => ({
            question: q.question,
            selected: answers[i],
            correct: q.correct
        }))
    };

    let res = await fetch("http://127.0.0.1:8000/submit-quiz/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    let data = await res.json();

    document.getElementById("result").innerHTML =
        `Score: ${data.score} / ${quizData.length}`;
}


window.onload = function () {
    let name = localStorage.getItem("name") || "Student";
    document.getElementById("username").innerText = name;

    loadQuiz();
};