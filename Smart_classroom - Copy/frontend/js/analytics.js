let chart = null;
let lastCount = -1;

async function loadAnalytics() {

    try {
        let res = await fetch("http://127.0.0.1:8000/get-results/");
        let data = await res.json();

        let results = data.results || [];

        console.log("Analytics:", results);

        if (results.length === lastCount) return;
        lastCount = results.length;

        let totalStudents = results.length;
        let totalScore = 0;

        results.forEach(r => {
            totalScore += r.score;
        });

        let average = totalStudents > 0
            ? (totalScore / totalStudents).toFixed(2)
            : 0;

        let totalEl = document.getElementById("totalStudents");
        let avgEl = document.getElementById("averageScore");

        if (totalEl) totalEl.innerText = totalStudents;
        if (avgEl) avgEl.innerText = average;

        let ctx = document.getElementById("chart").getContext("2d");

        if (chart) chart.destroy();

        chart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Total Students", "Average Score"],
                datasets: [{
                    label: "Analytics",
                    data: [totalStudents, average]
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

    } catch (err) {
        console.log(err);
    }
}

loadAnalytics();

// check for updates every 3 sec
setInterval(loadAnalytics, 3000);