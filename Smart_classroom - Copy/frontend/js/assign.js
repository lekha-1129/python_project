let q = [];

function addQ() {

    let question = document.getElementById("question").value;
    let o1 = document.getElementById("o1").value;
    let o2 = document.getElementById("o2").value;
    let o3 = document.getElementById("o3").value;
    let o4 = document.getElementById("o4").value;
    let c = document.getElementById("correct").value;

    if (!question || !o1 || !o2 || !o3 || !o4 || c === "") {
        alert("Fill all fields");
        return;
    }

    q.push({
        question: question,
        options: [o1, o2, o3, o4],
        correct: parseInt(c)
    });

    showPreview();

    document.getElementById("question").value = "";
    document.getElementById("o1").value = "";
    document.getElementById("o2").value = "";
    document.getElementById("o3").value = "";
    document.getElementById("o4").value = "";
    document.getElementById("correct").value = "";
}

function showPreview() {
    let html = "<h3>Preview:</h3>";

    q.forEach((item, i) => {
        html += `<div>
            <b>Q${i+1}: ${item.question}</b><br>
            ${item.options.join(", ")}
        </div>`;
    });

    document.getElementById("preview").innerHTML = html;
}

function submitQuiz() {
    fetch("http://127.0.0.1:8000/create-quiz/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions: q })
    })
    .then(() => alert("Quiz Assigned"));
}